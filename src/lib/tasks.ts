import { isDateString } from "@/lib/dates";
import type { NewTask, Task, TaskStatus } from "@/types/task";

// crypto.randomUUID は HTTPS / localhost 以外では使えないため使用しない
function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

/** タイトルが空白のみの場合は null を返す。形式が不正な期限は未設定として扱う。 */
export function createTask({
  title,
  description,
  assignee,
  priority,
  dueDate,
}: NewTask): Task | null {
  const trimmedTitle = title.trim();
  if (trimmedTitle === "") return null;

  return {
    id: generateId(),
    title: trimmedTitle,
    description: description.trim(),
    assignee: assignee.trim(),
    priority,
    // 保存データの読み込み時に除かれないよう、読み込み側と同じ基準で検証する
    dueDate: isDateString(dueDate) ? dueDate : "",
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

/** today（YYYY-MM-DD）より前が期限の未完了タスクなら true。today が空文字なら判定しない。 */
export function isOverdue(
  { dueDate, status }: Pick<Task, "dueDate" | "status">,
  today: string,
): boolean {
  return dueDate !== "" && status !== "done" && dueDate < today;
}
