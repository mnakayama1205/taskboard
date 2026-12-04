import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TaskFilterBar } from "@/components/task/TaskFilterBar";
import { EMPTY_FILTER } from "@/lib/filter";
import type { TaskFilter } from "@/types/task";

function setup(filter: Partial<TaskFilter> = {}, assignees = ["佐藤", "all"]) {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <TaskFilterBar
      filter={{ ...EMPTY_FILTER, ...filter }}
      assignees={assignees}
      totalCount={5}
      visibleCount={2}
      onChange={onChange}
    />,
  );
  return { user, onChange };
}

describe("TaskFilterBar", () => {
  it("検索語の変更を伝える", async () => {
    const { user, onChange } = setup();
    await user.type(
      screen.getByRole("searchbox", { name: "タイトル・説明を検索" }),
      "設",
    );
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ ...EMPTY_FILTER, query: "設" });
  });

  it.each([
    { option: "佐藤", assignee: "佐藤" },
    { option: "未割り当て", assignee: "" },
    { option: "all", assignee: "all" },
  ])("担当者の「$option」を選べる", async ({ option, assignee }) => {
    const { user, onChange } = setup();
    const select = screen.getByRole("combobox", { name: "担当者で絞り込み" });
    // 文字列を渡すと value にも一致するため、表示名で特定した要素を渡す
    await user.selectOptions(select, within(select).getByRole("option", { name: option }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ ...EMPTY_FILTER, assignee });
  });

  it("優先度を選べる", async () => {
    const { user, onChange } = setup();
    await user.selectOptions(
      screen.getByRole("combobox", { name: "優先度で絞り込み" }),
      "高",
    );
    expect(onChange).toHaveBeenCalledExactlyOnceWith({ ...EMPTY_FILTER, priority: "high" });
  });

  it("「すべて」を選ぶと条件を外す", async () => {
    const { user, onChange } = setup({ assignee: "佐藤", priority: "high" });
    await user.selectOptions(screen.getByLabelText("担当者で絞り込み"), "すべて");
    expect(onChange).toHaveBeenLastCalledWith({ ...EMPTY_FILTER, priority: "high" });
    await user.selectOptions(screen.getByLabelText("優先度で絞り込み"), "すべて");
    expect(onChange).toHaveBeenLastCalledWith({ ...EMPTY_FILTER, assignee: "佐藤" });
  });

  it("選択中の担当者が一覧から消えても候補に残す", () => {
    setup({ assignee: "鈴木" });
    const select = screen.getByLabelText("担当者で絞り込み");
    expect(select).toHaveDisplayValue("鈴木");
    expect(within(select).getAllByRole("option")).toHaveLength(5);
  });

  it("件数を表示し、条件をまとめてクリアできる", async () => {
    const { user, onChange } = setup({ query: "設計", priority: "high" });
    expect(screen.getByRole("status", { name: "表示件数" })).toHaveTextContent("5件中2件を表示");
    await user.click(screen.getByRole("button", { name: "条件をクリア" }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith(EMPTY_FILTER);
  });

  it("条件がなければクリアできない", () => {
    setup();
    expect(screen.getByRole("button", { name: "条件をクリア" })).toBeDisabled();
  });
});
