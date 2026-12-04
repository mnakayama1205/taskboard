import { useState, useSyncExternalStore } from "react";
import { EMPTY_FILTER, filterTasks } from "@/lib/filter";
import { createTask, moveTask } from "@/lib/tasks";
import { createTaskStore, EMPTY_SNAPSHOT } from "@/lib/taskStore";
import type { NewTask, TaskFilter, TaskStatus } from "@/types/task";

// 保存データはサーバー側では参照できないため、ハイドレーションが終わるまで空にする
const getServerSnapshot = () => EMPTY_SNAPSHOT;

export function useTasks() {
  const [store] = useState(createTaskStore);
  const { tasks, saveFailed } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    getServerSnapshot,
  );
  const [filter, setFilter] = useState<TaskFilter>(EMPTY_FILTER);

  return {
    tasks,
    visibleTasks: filterTasks(tasks, filter),
    saveFailed,
    filter,
    setFilter,
    addTask: (input: NewTask) => {
      const task = createTask(input);
      if (task) store.update((current) => [...current, task]);
    },
    moveTask: (id: string, status: TaskStatus) =>
      store.update((current) => moveTask(current, id, status)),
  };
}
