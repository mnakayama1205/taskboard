import { describe, expect, it } from "vitest";
import { EMPTY_FILTER, filterTasks, getAssignees, isFilterActive } from "@/lib/filter";
import type { Task, TaskFilter } from "@/types/task";

const base: Task = {
  id: "",
  title: "",
  description: "",
  assignee: "",
  priority: "medium",
  dueDate: "",
  status: "todo",
};

const tasks: Task[] = [
  { ...base, id: "a", title: "API設計", assignee: "佐藤", priority: "high" },
  { ...base, id: "b", title: "実装", description: "apiの呼び出し", assignee: "鈴木" },
  { ...base, id: "c", title: "確認", assignee: "佐藤", priority: "low" },
  { ...base, id: "d", title: "買い物", priority: "high" },
];

const idsOf = (filter: Partial<TaskFilter>) =>
  filterTasks(tasks, { ...EMPTY_FILTER, ...filter }).map(({ id }) => id);

describe("filterTasks", () => {
  it("条件がなければすべてのタスクを順序を保って返す", () => {
    expect(idsOf({})).toEqual(["a", "b", "c", "d"]);
  });

  it.each(["api", "API", "ＡＰＩ", "  api　"])(
    "%j でタイトルと説明を表記の違いを無視して検索する",
    (query) => {
      expect(idsOf({ query })).toEqual(["a", "b"]);
    },
  );

  it("半角カナの検索語で全角カナのタスクを見つける", () => {
    const kana = [{ ...base, id: "k", title: "テスト" }];
    expect(filterTasks(kana, { ...EMPTY_FILTER, query: "ﾃｽﾄ" })).toEqual(kana);
  });

  it("タイトルと説明をまたぐ文字列には一致しない", () => {
    const task = { ...base, title: "設計", description: "確認" };
    expect(filterTasks([task], { ...EMPTY_FILTER, query: "設計確認" })).toEqual([]);
  });

  it("検索は担当者を対象にしない", () => {
    expect(idsOf({ query: "佐藤" })).toEqual([]);
  });

  it("空白のみの検索語は条件なしとして扱う", () => {
    expect(idsOf({ query: " 　" })).toEqual(["a", "b", "c", "d"]);
  });

  it("担当者で絞り込む", () => {
    expect(idsOf({ assignee: "佐藤" })).toEqual(["a", "c"]);
  });

  it("未割り当てのタスクに絞り込む", () => {
    expect(idsOf({ assignee: "" })).toEqual(["d"]);
  });

  it("優先度で絞り込む", () => {
    expect(idsOf({ priority: "high" })).toEqual(["a", "d"]);
  });

  it("複数の条件をすべて満たすタスクに絞り込む", () => {
    expect(idsOf({ query: "設計", assignee: "佐藤", priority: "high" })).toEqual(["a"]);
    expect(idsOf({ query: "設計", assignee: "佐藤", priority: "low" })).toEqual([]);
  });
});

describe("isFilterActive", () => {
  it.each<{ name: string; filter: Partial<TaskFilter>; expected: boolean }>([
    { name: "条件なし", filter: {}, expected: false },
    { name: "空白のみの検索語", filter: { query: " " }, expected: false },
    { name: "検索語", filter: { query: "a" }, expected: true },
    { name: "未割り当て", filter: { assignee: "" }, expected: true },
    { name: "優先度", filter: { priority: "low" }, expected: true },
  ])("$name なら $expected", ({ filter, expected }) => {
    expect(isFilterActive({ ...EMPTY_FILTER, ...filter })).toBe(expected);
  });
});

describe("getAssignees", () => {
  it("未割り当てを除き、重複のない一覧を並べて返す", () => {
    const names = ["b", "a", "", "b"];
    expect(getAssignees(names.map((assignee) => ({ assignee })))).toEqual(["a", "b"]);
  });

  it("タスクがなければ空の一覧を返す", () => {
    expect(getAssignees([])).toEqual([]);
  });
});
