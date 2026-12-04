import type { TaskPriority } from "@/types/task";

export type PriorityDefinition = {
  priority: TaskPriority;
  label: string;
};

export const PRIORITIES: readonly PriorityDefinition[] = [
  { priority: "high", label: "高" },
  { priority: "medium", label: "中" },
  { priority: "low", label: "低" },
];

export const DEFAULT_PRIORITY: TaskPriority = "medium";

export function findPriority(value: unknown): PriorityDefinition | undefined {
  return PRIORITIES.find(({ priority }) => priority === value);
}
