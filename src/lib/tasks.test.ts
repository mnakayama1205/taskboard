import { describe, expect, it } from "vitest";
import { parseTasks, serializeTasks } from "@/lib/taskStorage";
import { createTask, getTasksByStatus, isOverdue, moveTask } from "@/lib/tasks";
import type { NewTask, Task } from "@/types/task";

const details = { assignee: "", priority: "medium", dueDate: "" } as const;

const tasks: Task[] = [
  { id: "a", title: "A", description: "", status: "todo", ...details },
  { id: "b", title: "B", description: "", status: "todo", ...details },
  { id: "c", title: "C", description: "", status: "done", ...details },
];

const newTask: NewTask = { title: "設計", description: "", ...details };

describe("createTask", () => {
  it("前後の空白を除き、未着手のタスクを作る", () => {
    expect(createTask({ ...newTask, title: " 買い物 ", description: " 牛乳 " })).toMatchObject({
      title: "買い物",
      description: "牛乳",
      status: "todo",
    });
  });

  it("タスクごとに異なる id を割り当てる", () => {
    expect(createTask(newTask)?.id).not.toBe(createTask(newTask)?.id);
  });

  it("担当者・優先度・期限を引き継ぎ、担当者の前後の空白を除く", () => {
    expect(
      createTask({
        ...newTask,
        assignee: " 佐藤 ",
        priority: "high",
        dueDate: "2026-12-10",
      }),
    ).toMatchObject({ assignee: "佐藤", priority: "high", dueDate: "2026-12-10" });
  });

  it("担当者と期限が未設定でも作成できる", () => {
    expect(createTask({ ...newTask, assignee: "　" })).toMatchObject({
      assignee: "",
      dueDate: "",
    });
  });

  it.each(["2026-1-5", "明日", "10000-01-01"])("形式が不正な期限 (%j) は未設定にする", (dueDate) => {
    expect(createTask({ ...newTask, dueDate })).toMatchObject({ dueDate: "" });
  });

  it("作成したタスクは保存して読み込んでも失われない", () => {
    const created = [
      createTask({ ...newTask, assignee: " 佐藤 ", priority: "low", dueDate: "2026-12-10" }),
      createTask({ ...newTask, dueDate: "不正" }),
    ].filter((task) => task !== null);
    expect(parseTasks(serializeTasks(created))).toEqual(created);
  });

  it.each(["", "  ", "　"])("タイトルが空白のみ (%j) なら null を返す", (title) => {
    expect(createTask({ ...newTask, title })).toBeNull();
  });
});

describe("getTasksByStatus", () => {
  it("指定した列のタスクを順序を保って返す", () => {
    expect(getTasksByStatus(tasks, "todo").map(({ id }) => id)).toEqual(["a", "b"]);
    expect(getTasksByStatus(tasks, "in-progress")).toEqual([]);
  });
});

describe("moveTask", () => {
  it("移動先の列の末尾に追加し、元の配列を変更しない", () => {
    const before = structuredClone(tasks);
    const moved = moveTask(tasks, "a", "done");

    expect(getTasksByStatus(moved, "done").map(({ id }) => id)).toEqual(["c", "a"]);
    expect(getTasksByStatus(moved, "todo").map(({ id }) => id)).toEqual(["b"]);
    expect(tasks).toEqual(before);
  });

  it("進行中から保留を経て完了へ移動できる", () => {
    const started = moveTask(tasks, "a", "in-progress");
    const held = moveTask(started, "a", "on-hold");
    expect(getTasksByStatus(held, "on-hold").map(({ id }) => id)).toEqual(["a"]);
    expect(getTasksByStatus(held, "in-progress")).toEqual([]);

    const done = moveTask(held, "a", "done");
    expect(getTasksByStatus(done, "on-hold")).toEqual([]);
    expect(getTasksByStatus(done, "done").map(({ id }) => id)).toEqual(["c", "a"]);
  });

  it("同じ列への移動や存在しない id では何もしない", () => {
    expect(moveTask(tasks, "a", "todo")).toBe(tasks);
    expect(moveTask(tasks, "unknown", "done")).toBe(tasks);
  });
});

describe("isOverdue", () => {
  const today = "2026-12-10";

  it.each([
    { name: "昨日", dueDate: "2026-12-09", expected: true },
    { name: "当日", dueDate: "2026-12-10", expected: false },
    { name: "明日", dueDate: "2026-12-11", expected: false },
    { name: "未設定", dueDate: "", expected: false },
  ])("期限が $name なら $expected", ({ dueDate, expected }) => {
    expect(isOverdue({ dueDate, status: "todo" }, today)).toBe(expected);
  });

  it("完了したタスクは期限切れにしない", () => {
    expect(isOverdue({ dueDate: "2026-12-09", status: "done" }, today)).toBe(false);
  });

  it("今日の日付が未確定なら期限切れにしない", () => {
    expect(isOverdue({ dueDate: "2026-12-09", status: "todo" }, "")).toBe(false);
  });
});
