import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AddTaskForm } from "@/components/task/AddTaskForm";

describe("AddTaskForm", () => {
  it("入力内容を渡し、送信後に入力欄を初期値に戻す", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddTaskForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText("タイトル"), "設計");
    await user.type(screen.getByLabelText("説明"), "画面を描く");
    await user.type(screen.getByLabelText("担当者"), "佐藤");
    await user.selectOptions(screen.getByLabelText("優先度"), "高");
    await user.type(screen.getByLabelText("期限"), "2026-12-10");
    await user.click(screen.getByRole("button", { name: "追加" }));

    expect(onAdd).toHaveBeenCalledExactlyOnceWith({
      title: "設計",
      description: "画面を描く",
      assignee: "佐藤",
      priority: "high",
      dueDate: "2026-12-10",
    });
    expect(screen.getByLabelText("タイトル")).toHaveValue("");
    expect(screen.getByLabelText("説明")).toHaveValue("");
    expect(screen.getByLabelText("担当者")).toHaveValue("");
    expect(screen.getByLabelText("優先度")).toHaveDisplayValue("中");
    expect(screen.getByLabelText("期限")).toHaveValue("");
  });

  it("タイトルだけで追加でき、優先度は中になる", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddTaskForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText("タイトル"), "設計{Enter}");

    expect(onAdd).toHaveBeenCalledExactlyOnceWith({
      title: "設計",
      description: "",
      assignee: "",
      priority: "medium",
      dueDate: "",
    });
  });

  it("タイトルが空白のみなら送信できない", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddTaskForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText("タイトル"), "  {Enter}");

    expect(screen.getByRole("button", { name: "追加" })).toBeDisabled();
    expect(onAdd).not.toHaveBeenCalled();
  });

  it("追加ボタンで送信した後、タイトルの入力欄にフォーカスを戻す", async () => {
    const user = userEvent.setup();
    render(<AddTaskForm onAdd={vi.fn()} />);

    await user.type(screen.getByLabelText("タイトル"), "設計");
    await user.click(screen.getByRole("button", { name: "追加" }));

    expect(screen.getByLabelText("タイトル")).toHaveFocus();
  });

  it("タイトルを必須入力にし、空のうちは追加ボタンを無効にする", () => {
    render(<AddTaskForm onAdd={vi.fn()} />);

    expect(screen.getByLabelText("タイトル")).toBeRequired();
    expect(screen.getByRole("button", { name: "追加" })).toBeDisabled();
  });

  it("期限に入力できる年を4桁までに制限する", () => {
    render(<AddTaskForm onAdd={vi.fn()} />);

    expect(screen.getByLabelText("期限")).toHaveAttribute("max", "9999-12-31");
  });
});
