import type { NewTask, Task, TaskStatus } from "@/types/task";

// crypto.randomUUID は HTTPS / localhost 以外では使えないため使用しない
function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

/** タイトルが空白のみの場合は null を返す。 */
export function createTask({ title, description }: NewTask): Task | null {
  const trimmedTitle = title.trim();
  if (trimmedTitle === "") return null;

  return {
    id: generateId(),
    title: trimmedTitle,
    description: description.trim(),
    status: "todo",
  };
}

export function getTasksByStatus(
  tasks: readonly Task[],
  status: TaskStatus,
): Task[] {
  return tasks.filter((task) => task.status === status);
}

/** タスクを移動先の列の末尾へ移す。移動が不要なら元の配列をそのまま返す。 */
export function moveTask(tasks: Task[], id: string, status: TaskStatus): Task[] {
  const target = tasks.find((task) => task.id === id);
  if (!target || target.status === status) return tasks;

  return [...tasks.filter((task) => task.id !== id), { ...target, status }];
}
