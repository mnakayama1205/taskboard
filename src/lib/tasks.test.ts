import { describe, expect, it } from "vitest";
import { createTask, getTasksByStatus, moveTask } from "@/lib/tasks";
import type { Task } from "@/types/task";

const tasks: Task[] = [
  { id: "a", title: "A", description: "", status: "todo" },
  { id: "b", title: "B", description: "", status: "todo" },
  { id: "c", title: "C", description: "", status: "done" },
];

describe("createTask", () => {
  it("前後の空白を除き、未着手のタスクを作る", () => {
    expect(createTask({ title: " 買い物 ", description: " 牛乳 " })).toMatchObject({
      title: "買い物",
      description: "牛乳",
      status: "todo",
    });
  });

  it("タスクごとに異なる id を割り当てる", () => {
    const input = { title: "同じ", description: "" };
    expect(createTask(input)?.id).not.toBe(createTask(input)?.id);
  });

  it.each(["", "  ", "　"])("タイトルが空白のみ (%j) なら null を返す", (title) => {
    expect(createTask({ title, description: "説明" })).toBeNull();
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
