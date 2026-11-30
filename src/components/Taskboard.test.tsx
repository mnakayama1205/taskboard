import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { Taskboard } from "@/components/Taskboard";

it("追加したタスクが未着手の列に表示される", async () => {
  const user = userEvent.setup();
  render(<Taskboard />);

  await user.type(screen.getByLabelText("タイトル"), "買い物{Enter}");

  const todo = within(screen.getByRole("region", { name: "未着手" }));
  expect(todo.getByText("買い物")).toBeInTheDocument();
  expect(todo.getByRole("img", { name: "1件" })).toBeInTheDocument();
});
