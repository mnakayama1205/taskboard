import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Taskboard } from "@/components/Taskboard";
import { COLUMNS } from "@/lib/columns";
import { serializeTasks, STORAGE_KEY } from "@/lib/taskStorage";
import type { Task } from "@/types/task";

const base: Task = {
  id: "",
  title: "",
  description: "",
  assignee: "",
  priority: "medium",
  dueDate: "",
  status: "todo",
};

const saveTasks = (tasks: Task[]) =>
  localStorage.setItem(STORAGE_KEY, serializeTasks(tasks));
const column = (name: string) => within(screen.getByRole("region", { name }));
const visibleTitles = () =>
  screen.queryAllByRole("heading", { level: 3 }).map((el) => el.textContent);

it("追加したタスクが未着手の列に表示される", async () => {
  const user = userEvent.setup();
  render(<Taskboard />);

  await user.type(screen.getByLabelText("タイトル"), "買い物{Enter}");

  const todo = within(screen.getByRole("region", { name: "未着手" }));
  expect(todo.getByText("買い物")).toBeInTheDocument();
  expect(todo.getByRole("img", { name: "1件" })).toBeInTheDocument();
});

it("入力した担当者・優先度・期限がカードに表示される", async () => {
  const user = userEvent.setup();
  render(<Taskboard />);

  await user.type(screen.getByLabelText("担当者"), "佐藤");
  await user.selectOptions(screen.getByLabelText("優先度"), "高");
  // 実行日に左右されないよう、必ず過去になる日付を使う
  await user.type(screen.getByLabelText("期限"), "2000-01-01");
  await user.type(screen.getByLabelText("タイトル"), "買い物{Enter}");

  const todo = within(screen.getByRole("region", { name: "未着手" }));
  expect(todo.getByText("担当: 佐藤")).toBeInTheDocument();
  expect(todo.getByText("優先度: 高")).toBeInTheDocument();
  expect(todo.getByText("期限: 2000/01/01（期限切れ）")).toBeInTheDocument();
});

describe("永続化", () => {
  it("再マウント後も4列それぞれのタスクが3項目とともに残る", () => {
    saveTasks(
      COLUMNS.map(({ status, label }) => ({
        ...base,
        id: status,
        title: `${label}の仕事`,
        assignee: "佐藤",
        priority: "high",
        dueDate: "2999-12-31",
        status,
      })),
    );
    render(<Taskboard />);

    for (const { label } of COLUMNS) {
      expect(column(label).getByText(`${label}の仕事`)).toBeInTheDocument();
      expect(column(label).getByText("担当: 佐藤")).toBeInTheDocument();
      expect(column(label).getByText("優先度: 高")).toBeInTheDocument();
      expect(column(label).getByText("期限: 2999/12/31")).toBeInTheDocument();
    }
  });

  it("追加したタスクが再マウント後も残る", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Taskboard />);
    await user.type(screen.getByLabelText("タイトル"), "買い物{Enter}");
    unmount();

    render(<Taskboard />);
    expect(column("未着手").getByText("買い物")).toBeInTheDocument();
  });

  it("保存に失敗すると知らせ、タスクは表示し続ける", async () => {
    const user = userEvent.setup();
    render(<Taskboard />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("容量超過", "QuotaExceededError");
    });

    await user.type(screen.getByLabelText("タイトル"), "買い物{Enter}");

    expect(screen.getByRole("alert")).toHaveTextContent("保存できませんでした");
    expect(column("未着手").getByText("買い物")).toBeInTheDocument();
  });
});

describe("検索とフィルター", () => {
  const tasks: Task[] = [
    { ...base, id: "a", title: "設計", assignee: "佐藤", priority: "high" },
    { ...base, id: "b", title: "実装", description: "設計に沿う", assignee: "鈴木" },
    { ...base, id: "c", title: "確認", assignee: "佐藤", status: "done" },
  ];

  it("検索と絞り込みを組み合わせ、クリアで元に戻せる", async () => {
    const user = userEvent.setup();
    saveTasks(tasks);
    render(<Taskboard />);
    expect(screen.getByRole("status", { name: "表示件数" })).toHaveTextContent("3件中3件を表示");

    await user.type(screen.getByLabelText("タイトル・説明を検索"), "設計");
    expect(visibleTitles()).toEqual(["設計", "実装"]);

    await user.selectOptions(screen.getByLabelText("担当者で絞り込み"), "鈴木");
    expect(visibleTitles()).toEqual(["実装"]);
    expect(screen.getByRole("status", { name: "表示件数" })).toHaveTextContent("3件中1件を表示");
    expect(column("未着手").getByRole("img", { name: "1件" })).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("優先度で絞り込み"), "高");
    expect(visibleTitles()).toEqual([]);
    expect(screen.getAllByText("条件に一致するタスクはありません")).toHaveLength(4);

    await user.click(screen.getByRole("button", { name: "条件をクリア" }));
    expect(visibleTitles()).toEqual(["設計", "実装", "確認"]);
    expect(column("保留").getByText("タスクはありません")).toBeInTheDocument();
  });

  it("条件に合わないタスクを追加しても失われない", async () => {
    const user = userEvent.setup();
    saveTasks(tasks);
    render(<Taskboard />);
    await user.selectOptions(screen.getByLabelText("担当者で絞り込み"), "鈴木");
    await user.type(screen.getByLabelText("タイトル"), "買い物{Enter}");
    expect(screen.getByRole("status", { name: "表示件数" })).toHaveTextContent("4件中1件を表示");

    await user.click(screen.getByRole("button", { name: "条件をクリア" }));
    expect(column("未着手").getByText("買い物")).toBeInTheDocument();
  });

  it("絞り込み中に移動しても、表示されていないタスクは失われない", async () => {
    mockColumnLayout();
    const user = userEvent.setup();
    saveTasks(tasks);
    render(<Taskboard />);
    await user.selectOptions(screen.getByLabelText("担当者で絞り込み"), "佐藤");
    expect(visibleTitles()).toEqual(["設計", "確認"]);

    // キーボードで「設計」を持ち上げ、右隣の進行中の列に置く
    const card = column("未着手").getByRole("button", { name: /設計/ });
    act(() => card.focus());
    await user.keyboard("[Space]");
    await user.keyboard("[ArrowRight]");
    await user.keyboard("[Space]");

    expect(column("進行中").getByText("設計")).toBeInTheDocument();
    expect(screen.getByRole("status", { name: "表示件数" })).toHaveTextContent("3件中2件を表示");

    await user.click(screen.getByRole("button", { name: "条件をクリア" }));
    expect(column("未着手").getByText("実装")).toBeInTheDocument();
    expect(column("進行中").getByText("設計")).toBeInTheDocument();
    expect(column("完了").getByText("確認")).toBeInTheDocument();
  });
});

/** jsdom は描画位置を計算しないため、列を横に並べた配置を再現する。 */
function mockColumnLayout() {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (
    this: Element,
  ) {
    const section = this.closest("section[aria-label]");
    const index = COLUMNS.findIndex(({ label }) => label === section?.getAttribute("aria-label"));
    const isColumn = this === section;
    const left = Math.max(index, 0) * 300 + (isColumn ? 0 : 10);
    const top = isColumn ? 0 : 50;
    const width = isColumn ? 280 : 260;
    const height = isColumn ? 500 : 60;
    return DOMRect.fromRect({ x: left, y: top, width, height });
  });
}
