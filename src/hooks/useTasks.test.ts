import { act, render, renderHook } from "@testing-library/react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { useTasks } from "@/hooks/useTasks";
import { EMPTY_FILTER } from "@/lib/filter";
import { serializeTasks, STORAGE_KEY } from "@/lib/taskStorage";
import type { NewTask, Task } from "@/types/task";

const newTask: NewTask = {
  title: "",
  description: "説明",
  assignee: "",
  priority: "medium",
  dueDate: "",
};

describe("useTasks", () => {
  it("担当者・優先度・期限は追加後も移動後も保持される", () => {
    const { result } = renderHook(() => useTasks());
    const details = {
      assignee: "佐藤",
      priority: "high",
      dueDate: "2026-12-10",
    } as const;

    act(() => result.current.addTask({ title: "設計", description: "", ...details }));
    expect(result.current.tasks).toMatchObject([details]);

    act(() => result.current.moveTask(result.current.tasks[0].id, "done"));
    expect(result.current.tasks).toMatchObject([{ ...details, status: "done" }]);
  });

  it("タスクを追加して別の列へ移動できる", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask({ ...newTask, title: "設計" }));
    expect(result.current.tasks).toMatchObject([{ title: "設計", status: "todo" }]);

    act(() => result.current.moveTask(result.current.tasks[0].id, "done"));
    expect(result.current.tasks).toMatchObject([{ title: "設計", status: "done" }]);
  });

  it("タイトルが空のタスクは追加しない", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask({ ...newTask, title: " " }));
    expect(result.current.tasks).toEqual([]);
  });

  it("再マウントしてもタスクが残る", () => {
    const first = renderHook(() => useTasks());
    act(() => first.result.current.addTask({ ...newTask, title: "設計" }));
    act(() =>
      first.result.current.moveTask(first.result.current.tasks[0].id, "on-hold"),
    );
    const saved = first.result.current.tasks;
    first.unmount();

    const second = renderHook(() => useTasks());
    expect(second.result.current.tasks).toEqual(saved);
    expect(second.result.current.tasks).toMatchObject([
      { title: "設計", status: "on-hold" },
    ]);
  });

  it("絞り込んでも全タスクを保持し、条件に合うものだけを返す", () => {
    const { result } = renderHook(() => useTasks());
    act(() => {
      result.current.addTask({ ...newTask, title: "設計" });
      result.current.addTask({ ...newTask, title: "実装" });
    });

    act(() => result.current.setFilter({ ...EMPTY_FILTER, query: "設計" }));

    expect(result.current.tasks).toHaveLength(2);
    expect(result.current.visibleTasks).toMatchObject([{ title: "設計" }]);
  });

  describe("サーバー側の描画", () => {
    const saved: Task[] = [{ ...newTask, id: "a", title: "設計", status: "todo" }];
    const Titles = () =>
      createElement(
        "p",
        null,
        `[${useTasks()
          .tasks.map(({ title }) => title)
          .join()}]`,
      );

    it("保存データを参照せず空になる", () => {
      const getItem = vi.spyOn(Storage.prototype, "getItem");
      expect(renderToString(createElement(Titles))).toBe("<p>[]</p>");
      expect(getItem).not.toHaveBeenCalled();
    });

    it("ハイドレーション後に保存データを表示し、上書きしない", () => {
      const raw = serializeTasks(saved);
      localStorage.setItem(STORAGE_KEY, raw);
      const onRecoverableError = vi.fn();
      const container = document.createElement("div");
      container.innerHTML = renderToString(createElement(Titles));

      render(createElement(Titles), { container, hydrate: true, onRecoverableError });

      expect(container).toHaveTextContent("[設計]");
      expect(localStorage.getItem(STORAGE_KEY)).toBe(raw);
      expect(onRecoverableError).not.toHaveBeenCalled();
    });
  });
});
