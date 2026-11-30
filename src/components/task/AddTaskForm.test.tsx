import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AddTaskForm } from "@/components/task/AddTaskForm";

describe("AddTaskForm", () => {
  it("入力内容を渡し、送信後に入力欄を空にする", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddTaskForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText("タイトル"), "設計");
    await user.type(screen.getByLabelText("説明"), "画面を描く");
    await user.click(screen.getByRole("button", { name: "追加" }));

    expect(onAdd).toHaveBeenCalledExactlyOnceWith({
      title: "設計",
      description: "画面を描く",
    });
    expect(screen.getByLabelText("タイトル")).toHaveValue("");
    expect(screen.getByLabelText("説明")).toHaveValue("");
  });

  it("タイトルが空白のみなら送信できない", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<AddTaskForm onAdd={onAdd} />);

    await user.type(screen.getByLabelText("タイトル"), "  {Enter}");

    expect(screen.getByRole("button", { name: "追加" })).toBeDisabled();
    expect(onAdd).not.toHaveBeenCalled();
  });
});
