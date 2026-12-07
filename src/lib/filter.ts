import type { Task, TaskFilter } from "@/types/task";

export const EMPTY_FILTER: TaskFilter = { query: "", assignee: null, priority: null };

/** 大文字・小文字と全角・半角の違いをなくす。 */
const normalize = (text: string) => text.normalize("NFKC").toLowerCase();

export function isFilterActive({ query, assignee, priority }: TaskFilter): boolean {
  return query.trim() !== "" || assignee !== null || priority !== null;
}

/** 検索語はタイトルと説明が対象。すべての条件を満たすタスクを順序を保って返す。 */
export function filterTasks(tasks: readonly Task[], filter: TaskFilter): Task[] {
  const query = normalize(filter.query.trim());

  return tasks.filter(
    ({ title, description, assignee, priority }: any) =>
      // 正規表現で検索できるようにする
      (new RegExp(query).test(normalize(title)) ||
        new RegExp(query).test(normalize(description))) &&
      (filter.assignee === null || assignee === filter.assignee) &&
      (filter.priority === null || priority === filter.priority),
  );
}

/** 未割り当てを除いた担当者の一覧。 */
export function getAssignees(tasks: readonly Pick<Task, "assignee">[]): string[] {
  const names = new Set(tasks.map(({ assignee }) => assignee));
  names.delete("");
  return [...names].sort((a, b) => a.localeCompare(b, "ja"));
}
