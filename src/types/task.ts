export type TaskStatus = "todo" | "in-progress" | "on-hold" | "done";

export type TaskPriority = "high" | "medium" | "low";

export type Task = {
  id: string;
  title: string;
  description: string;
  /** 未設定の場合は空文字 */
  assignee: string;
  priority: TaskPriority;
  /** YYYY-MM-DD 形式。未設定の場合は空文字 */
  dueDate: string;
  status: TaskStatus;
};

export type NewTask = Pick<
  Task,
  "title" | "description" | "assignee" | "priority" | "dueDate"
>;

export type TaskFilter = {
  query: string;
  /** null はすべて、空文字は未割り当て */
  assignee: string | null;
  /** null はすべて */
  priority: TaskPriority | null;
};
