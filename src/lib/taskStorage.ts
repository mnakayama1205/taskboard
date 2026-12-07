import { findColumn } from "@/lib/columns";
import { isDateString } from "@/lib/dates";
import { findPriority } from "@/lib/priorities";
import type { Task } from "@/types/task";

export const STORAGE_KEY = "taskboard:tasks";

const VERSION = 1;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// 以前は5桁以上の年も有効としていた。その保存データを失わないよう、期限だけを未設定にする
const LEGACY_LONG_YEAR_DATE = /^\d{5,}-\d{2}-\d{2}$/;

/** 期限を読み取る。未設定は空文字、読み取れない値は null を返す。 */
function parseDueDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (value === "" || isDateString(value)) return value;
  if (LEGACY_LONG_YEAR_DATE.test(value)) return "";
  return null;
}

function parseTask(value: unknown): Task | null {
  if (!isRecord(value)) return null;

  const { id, title, description, assignee } = value;
  const dueDate = parseDueDate(value.dueDate);
  const status = findColumn(value.status)?.status;
  const priority = findPriority(value.priority)?.priority;
  if (
    typeof id !== "string" ||
    id === "" ||
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof description !== "string" ||
    typeof assignee !== "string" ||
    dueDate === null ||
    !status ||
    !priority
  ) {
    return null;
  }

  // 作成時（createTask）と同じく前後の空白を除き、同じ担当者が別扱いにならないようにする。
  // 正規化した値は保存データには書き戻さず、次にストアの update で保存したときに揃う
  // （ハイドレーション中に保存しない方針のため、読み込みだけでは保存しない）
  return {
    id,
    title: title.trim(),
    description: description.trim(),
    assignee: assignee.trim(),
    priority,
    dueDate,
    status,
  };
}

/** 保存データを検証して読み取る。不正なタスクは除き、読み取れなければ空配列を返す。 */
export function parseTasks(raw: string | null): Task[] {
  if (raw === null) return [];

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!isRecord(data) || data.version !== VERSION || !Array.isArray(data.tasks)) {
    return [];
  }

  const tasks = new Map<string, Task>();
  for (const value of data.tasks) {
    const task = parseTask(value);
    if (task && !tasks.has(task.id)) tasks.set(task.id, task);
  }
  return [...tasks.values()];
}

export function serializeTasks(tasks: readonly Task[]): string {
  return JSON.stringify({ version: VERSION, tasks });
}
