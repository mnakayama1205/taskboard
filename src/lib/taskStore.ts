import { parseTasks, serializeTasks, STORAGE_KEY } from "@/lib/taskStorage";
import type { Task } from "@/types/task";

export type TaskSnapshot = {
  tasks: Task[];
  saveFailed: boolean;
};

/** サーバー側とハイドレーション時に使う空の状態。 */
export const EMPTY_SNAPSHOT: TaskSnapshot = { tasks: [], saveFailed: false };

// localStorage はブラウザの設定によって参照や書き込みで例外を投げる
function load(): TaskSnapshot {
  try {
    return { tasks: parseTasks(localStorage.getItem(STORAGE_KEY)), saveFailed: false };
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function save(tasks: Task[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, serializeTasks(tasks));
    return true;
  } catch {
    return false;
  }
}

/** localStorage に保存するタスクのストア。useSyncExternalStore で購読する。 */
export function createTaskStore() {
  const listeners = new Set<() => void>();
  let snapshot: TaskSnapshot | null = null;

  const notify = () => listeners.forEach((listener) => listener());

  // 変更がない間は同じ参照を返す必要があるため、読み込んだ結果を保持する
  const getSnapshot = () => (snapshot ??= load());

  // 別タブの変更で発生する。key が null になるのは clear された場合
  function handleStorage({ key }: StorageEvent) {
    if (key !== STORAGE_KEY && key !== null) return;
    snapshot = load();
    notify();
  }

  return {
    getSnapshot,
    subscribe(listener: () => void) {
      if (listeners.size === 0) window.addEventListener("storage", handleStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
      };
    },
    update(updater: (tasks: Task[]) => Task[]) {
      const current = getSnapshot();
      const tasks = updater(current.tasks);
      if (tasks === current.tasks) return;

      snapshot = { tasks, saveFailed: !save(tasks) };
      notify();
    },
  };
}
