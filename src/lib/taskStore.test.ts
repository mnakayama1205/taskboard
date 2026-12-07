import { describe, expect, it, vi } from "vitest";
import { serializeTasks, STORAGE_KEY } from "@/lib/taskStorage";
import { createTaskStore } from "@/lib/taskStore";
import type { Task } from "@/types/task";

const task: Task = {
  id: "a",
  title: "設計",
  description: "",
  assignee: "",
  priority: "medium",
  dueDate: "",
  status: "todo",
};
const other: Task = { ...task, id: "b", title: "実装" };

const save = (...tasks: Task[]) =>
  localStorage.setItem(STORAGE_KEY, serializeTasks(tasks));
const notifyStorage = (key: string | null) =>
  window.dispatchEvent(new StorageEvent("storage", { key }));
const denied = () => {
  throw new DOMException("拒否", "SecurityError");
};

describe("createTaskStore", () => {
  it("保存済みのタスクを読み込む", () => {
    save(task);
    expect(createTaskStore().getSnapshot()).toEqual({ tasks: [task], saveFailed: false });
  });

  it("変更がなければ同じスナップショットを返す", () => {
    save(task);
    const store = createTaskStore();
    expect(store.getSnapshot()).toBe(store.getSnapshot());
  });

  it("更新を保存して購読者に知らせる", () => {
    const store = createTaskStore();
    const listener = vi.fn();
    store.subscribe(listener);

    store.update((tasks) => [...tasks, task]);

    expect(store.getSnapshot().tasks).toEqual([task]);
    expect(listener).toHaveBeenCalledOnce();
    expect(createTaskStore().getSnapshot().tasks).toEqual([task]);
  });

  it("読み込み前に更新しても保存済みのタスクを失わない", () => {
    save(task);
    createTaskStore().update((tasks) => [...tasks, other]);
    expect(createTaskStore().getSnapshot().tasks).toEqual([task, other]);
  });

  it("読み込み時に正規化した値は、読み込みだけでは保存せず、次の更新で保存データに反映する", () => {
    const raw = JSON.stringify({
      version: 1,
      tasks: [{ ...task, assignee: " 佐藤 ", dueDate: "10000-01-01" }],
    });
    localStorage.setItem(STORAGE_KEY, raw);
    const store = createTaskStore();
    expect(store.getSnapshot().tasks).toEqual([{ ...task, assignee: "佐藤" }]);
    expect(localStorage.getItem(STORAGE_KEY)).toBe(raw);

    store.update((tasks) => [...tasks, other]);

    expect(localStorage.getItem(STORAGE_KEY)).toBe(
      serializeTasks([{ ...task, assignee: "佐藤" }, other]),
    );
  });

  it("配列が変わらない更新では保存も通知もしない", () => {
    const store = createTaskStore();
    const listener = vi.fn();
    store.subscribe(listener);
    const setItem = vi.spyOn(Storage.prototype, "setItem");

    store.update((tasks) => tasks);

    expect(setItem).not.toHaveBeenCalled();
    expect(listener).not.toHaveBeenCalled();
  });

  it("保存に失敗してもタスクを保持し、次に成功すると失敗を解除する", () => {
    const store = createTaskStore();
    const setItem = vi.spyOn(Storage.prototype, "setItem").mockImplementation(denied);
    store.update(() => [task]);
    expect(store.getSnapshot()).toEqual({ tasks: [task], saveFailed: true });

    setItem.mockRestore();
    store.update((tasks) => [...tasks, other]);
    expect(store.getSnapshot()).toEqual({ tasks: [task, other], saveFailed: false });
  });

  it("読み込みを拒否されても空で始められる", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(denied);
    expect(createTaskStore().getSnapshot().tasks).toEqual([]);
  });

  it.each([STORAGE_KEY, null])("別タブの変更 (key: %j) を反映する", (key) => {
    const store = createTaskStore();
    const listener = vi.fn();
    store.subscribe(listener);
    expect(store.getSnapshot().tasks).toEqual([]);

    save(task);
    notifyStorage(key);

    expect(store.getSnapshot().tasks).toEqual([task]);
    expect(listener).toHaveBeenCalledOnce();
  });

  it("別タブで削除されたら空にする", () => {
    save(task);
    const store = createTaskStore();
    store.subscribe(vi.fn());
    expect(store.getSnapshot().tasks).toEqual([task]);

    localStorage.removeItem(STORAGE_KEY);
    notifyStorage(STORAGE_KEY);

    expect(store.getSnapshot().tasks).toEqual([]);
  });

  it("別タブの変更の後の更新は、反映後のタスクに対して行う", () => {
    const store = createTaskStore();
    store.subscribe(vi.fn());
    store.getSnapshot();

    save(task);
    notifyStorage(STORAGE_KEY);
    store.update((tasks) => [...tasks, other]);

    expect(createTaskStore().getSnapshot().tasks).toEqual([task, other]);
  });

  it("無関係なキーの変更では通知しない", () => {
    const store = createTaskStore();
    const listener = vi.fn();
    store.subscribe(listener);
    notifyStorage("other");
    expect(listener).not.toHaveBeenCalled();
  });

  it("購読を解除すると別タブの変更を通知しない", () => {
    const store = createTaskStore();
    const listener = vi.fn();
    store.subscribe(listener)();
    notifyStorage(STORAGE_KEY);
    expect(listener).not.toHaveBeenCalled();
  });
});
