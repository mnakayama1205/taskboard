import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Board } from "@/components/board/Board";
import type { Task } from "@/types/task";

const tasks: Task[] = [
  { id: "a", title: "設計", description: "画面を描く", status: "todo" },
  { id: "b", title: "実装", description: "", status: "in-progress" },
  { id: "c", title: "確認待ち", description: "", status: "on-hold" },
];

describe("Board", () => {
  it("4列を順番に表示し、タスクを対応する列に置く", () => {
    render(<Board tasks={tasks} onMove={vi.fn()} />);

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
});
