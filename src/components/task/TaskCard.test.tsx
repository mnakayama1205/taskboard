import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TaskCard } from "@/components/task/TaskCard";
import type { Task } from "@/types/task";

const today = "2026-12-10";
const task: Task = {
  id: "a",
  title: "設計",
  description: "",
  status: "todo",
  assignee: "佐藤",
  priority: "high",
  dueDate: "2026-12-10",
};

describe("TaskCard", () => {
  it("担当者・優先度・期限を表示する", () => {
    render(<TaskCard task={task} today={today} />);

    expect(screen.getByText("担当: 佐藤")).toBeInTheDocument();
    expect(screen.getByText("優先度: 高")).toBeInTheDocument();
    expect(screen.getByText("期限: 2026/12/10")).toBeInTheDocument();
    expect(screen.queryByText(/期限切れ/)).not.toBeInTheDocument();
  });

  it("未設定の担当者と期限は表示しない", () => {
    render(<TaskCard task={{ ...task, assignee: "", dueDate: "" }} today={today} />);

    expect(screen.getByText("優先度: 高")).toBeInTheDocument();
    expect(screen.queryByText(/担当/)).not.toBeInTheDocument();
    expect(screen.queryByText(/期限/)).not.toBeInTheDocument();
  });

  it("期限を過ぎたタスクは期限切れと表示する", () => {
    render(<TaskCard task={{ ...task, dueDate: "2026-12-09" }} today={today} />);
    expect(screen.getByText("期限: 2026/12/09（期限切れ）")).toBeInTheDocument();
  });

  it("完了したタスクは期限を過ぎても期限切れと表示しない", () => {
    render(
      <TaskCard
        task={{ ...task, dueDate: "2026-12-09", status: "done" }}
        today={today}
      />,
    );
    expect(screen.getByText("期限: 2026/12/09")).toBeInTheDocument();
  });
});
