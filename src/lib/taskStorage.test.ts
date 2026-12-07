import { describe, expect, it } from "vitest";
import { getAssignees } from "@/lib/filter";
import { parseTasks, serializeTasks } from "@/lib/taskStorage";
import type { Task } from "@/types/task";

const task: Task = {
  id: "a",
  title: "設計",
  description: "画面",
  assignee: "佐藤",
  priority: "high",
  dueDate: "2026-12-10",
  status: "on-hold",
};

const stored = (...tasks: unknown[]) => JSON.stringify({ version: 1, tasks });

describe("taskStorage", () => {
  it("保存形式に変換したタスクを元に戻せる", () => {
    expect(parseTasks(serializeTasks([task]))).toEqual([task]);
  });

  it.each([
    null,
    "",
    "{",
    "null",
    "[]",
    '{"version":1}',
    '{"version":1,"tasks":{}}',
    '{"version":2,"tasks":[]}',
    '{"version":"1","tasks":[]}',
  ])("読み取れない保存データ (%j) は空として扱う", (raw) => {
    expect(parseTasks(raw)).toEqual([]);
  });

  it.each([
    null,
    "文字列",
    { ...task, status: "unknown" },
    { ...task, priority: "unknown" },
    { ...task, id: 1 },
    { ...task, id: "" },
    { ...task, title: " " },
    { ...task, description: undefined },
    { ...task, assignee: undefined },
    { ...task, title: 1 },
    { ...task, priority: undefined },
    { ...task, assignee: 1 },
    { ...task, dueDate: "明日" },
    { ...task, dueDate: "2026-1-5" },
    { ...task, dueDate: "10000-1-01" },
    { ...task, dueDate: undefined },
  ])("不正なタスク (%j) だけを除く", (invalid) => {
    expect(parseTasks(stored(invalid, task))).toEqual([task]);
  });

  it("id が重複するタスクは最初のものだけを残す", () => {
    expect(parseTasks(stored(task, { ...task, title: "重複" }))).toEqual([task]);
  });

  it("保存形式にない項目は読み込まない", () => {
    expect(parseTasks(stored({ ...task, extra: "余分" }))).toEqual([task]);
  });

  it("タイトル・説明・担当者は作成時と同じく前後の空白を除いて読み込む", () => {
    expect(
      parseTasks(
        stored({ ...task, title: " 設計 ", description: "画面\n", assignee: "佐藤　" }),
      ),
    ).toEqual([task]);
  });

  it("担当者が空白のみなら未割り当てとして読み込む", () => {
    expect(parseTasks(stored({ ...task, assignee: "  " }))).toEqual([
      { ...task, assignee: "" },
    ]);
  });

  it.each(["10000-01-01", "123456-12-31"])(
    "以前の形式で保存された5桁以上の年の期限 (%j) は、タスクを残して期限を未設定にする",
    (dueDate) => {
      const loaded = parseTasks(stored({ ...task, dueDate }));
      expect(loaded).toEqual([{ ...task, dueDate: "" }]);
      // 保存し直すと未設定のまま読み込める
      expect(parseTasks(serializeTasks(loaded))).toEqual(loaded);
    },
  );

  it("空白を除いた値は、保存し直すと保存データにも反映される", () => {
    const loaded = parseTasks(stored({ ...task, assignee: " 佐藤 " }));
    expect(JSON.parse(serializeTasks(loaded)).tasks[0].assignee).toBe("佐藤");
  });

  it("空白の有無が混在する担当者は、読み込み後の一覧で重複しない", () => {
    const loaded = parseTasks(
      stored(
        { ...task, id: "a", assignee: "佐藤" },
        { ...task, id: "b", assignee: "佐藤 " },
        { ...task, id: "c", assignee: "　佐藤" },
        { ...task, id: "d", assignee: " " },
      ),
    );
    expect(getAssignees(loaded)).toEqual(["佐藤"]);
  });

  it("期限が未設定のタスクを読み取れる", () => {
    const noDueDate = { ...task, dueDate: "" };
    expect(parseTasks(stored(noDueDate))).toEqual([noDueDate]);
  });
});
