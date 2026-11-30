import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useTasks } from "@/hooks/useTasks";

describe("useTasks", () => {
  it("タスクを追加して別の列へ移動できる", () => {
    const { result } = renderHook(() => useTasks());

    act(() => result.current.addTask({ title: "設計", description: "画面" }));
    expect(result.current.tasks).toMatchObject([{ title: "設計", status: "todo" }]);

    act(() => result.current.moveTask(result.current.tasks[0].id, "done"));
    expect(result.current.tasks).toMatchObject([{ title: "設計", status: "done" }]);
  });

  it("タイトルが空のタスクは追加しない", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask({ title: " ", description: "説明" }));
    expect(result.current.tasks).toEqual([]);
  });
});
