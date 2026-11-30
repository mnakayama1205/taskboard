import type { TaskStatus } from "@/types/task";

export type ColumnDefinition = {
  status: TaskStatus;
  label: string;
};

export const COLUMNS: readonly ColumnDefinition[] = [
  { status: "todo", label: "未着手" },
  { status: "in-progress", label: "進行中" },
  { status: "on-hold", label: "保留" },
  { status: "done", label: "完了" },
];

export function findColumn(id: unknown): ColumnDefinition | undefined {
  return COLUMNS.find((column) => column.status === id);
}
