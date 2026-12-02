import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Board } from "@/components/board/Board";
import type { Task } from "@/types/task";

const details = { assignee: "", priority: "medium", dueDate: "" } as const;

const tasks: Task[] = [
  { id: "a", title: "設計", description: "画面を描く", status: "todo", ...details },
  { id: "b", title: "実装", description: "", status: "in-progress", ...details },
  { id: "c", title: "確認待ち", description: "", status: "on-hold", ...details },
];

describe("Board", () => {
  it("4列を順番に表示し、タスクを対応する列に置く", () => {
    render(<Board tasks={tasks} today="2026-12-10" emptyMessage="タスクはありません" onMove={vi.fn()} />);

    expect(
      screen.getAllByRole("heading", { level: 2 }).map((el) => el.textContent),
    ).toEqual(["未着手", "進行中", "保留", "完了"]);

    const column = (name: string) => within(screen.getByRole("region", { name }));
    expect(column("未着手").getByText("設計")).toBeInTheDocument();
    expect(column("未着手").getByText("画面を描く")).toBeInTheDocument();
    expect(column("進行中").getByText("実装")).toBeInTheDocument();
    expect(column("保留").getByText("確認待ち")).toBeInTheDocument();
    expect(column("完了").getByText("タスクはありません")).toBeInTheDocument();
  });

  it("完了以外の列にある期限を過ぎたタスクを期限切れと表示する", () => {
    const dueDate = "2026-12-09";
    render(
      <Board
        tasks={[
          { ...tasks[0], dueDate },
          { ...tasks[1], dueDate, status: "done" },
        ]}
        today="2026-12-10"
        emptyMessage="タスクはありません"
        onMove={vi.fn()}
      />,
    );

    const column = (name: string) => within(screen.getByRole("region", { name }));
    expect(column("未着手").getByText(/期限切れ/)).toBeInTheDocument();
    expect(column("完了").queryByText(/期限切れ/)).not.toBeInTheDocument();
  });

  it("空の列に指定した文言を表示する", () => {
    render(
      <Board
        tasks={tasks}
        today="2026-12-10"
        emptyMessage="条件に一致するタスクはありません"
        onMove={vi.fn()}
      />,
    );

    const done = within(screen.getByRole("region", { name: "完了" }));
    expect(done.getByText("条件に一致するタスクはありません")).toBeInTheDocument();
  });

  it("タスクをキーボードで操作できるドラッグ可能なボタンとして公開する", () => {
    render(<Board tasks={tasks} today="2026-12-10" emptyMessage="タスクはありません" onMove={vi.fn()} />);

    const todo = within(screen.getByRole("region", { name: "未着手" }));
    const card = todo.getByRole("button", { name: /設計/ });
    expect(card).toHaveAttribute("tabindex", "0");
    expect(card).toHaveAttribute("aria-roledescription", "ドラッグ可能なタスク");
    expect(card).toHaveAccessibleDescription(/矢印キーで列を移動/);
  });

  it("各列のタスク件数を読み上げ用の文言で表示する", () => {
    render(<Board tasks={tasks} today="2026-12-10" emptyMessage="タスクはありません" onMove={vi.fn()} />);

    const todo = within(screen.getByRole("region", { name: "未着手" }));
    const done = within(screen.getByRole("region", { name: "完了" }));
    expect(todo.getByRole("img", { name: "1件" })).toBeInTheDocument();
    expect(done.getByRole("img", { name: "0件" })).toBeInTheDocument();
  });
});
