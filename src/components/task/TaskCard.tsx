import { formatDate } from "@/lib/dates";
import { findPriority } from "@/lib/priorities";
import { isOverdue } from "@/lib/tasks";
import type { Task, TaskPriority } from "@/types/task";

type TaskCardProps = {
  task: Task;
  /** 今日の日付（YYYY-MM-DD） */
  today: string;
};

const badgeClass = "max-w-full rounded px-1.5 py-0.5 break-words";

const priorityClasses: Record<TaskPriority, string> = {
  high: "bg-amber-100 text-amber-900",
  medium: "bg-sky-100 text-sky-900",
  low: "bg-slate-100 text-slate-700",
};

export function TaskCard({ task, today }: TaskCardProps) {
  const overdue = isOverdue(task, today);

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <h3 className="font-medium break-words text-slate-900">{task.title}</h3>
      {task.description && (
        <p className="mt-1 text-sm break-words whitespace-pre-wrap text-slate-600">
          {task.description}
        </p>
      )}
      <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
        <span className={`${badgeClass} ${priorityClasses[task.priority]}`}>
          {`優先度: ${findPriority(task.priority)?.label ?? ""}`}
        </span>
        {task.assignee && (
          <span className={`${badgeClass} bg-slate-100 text-slate-700`}>
            {`担当: ${task.assignee}`}
          </span>
        )}
        {task.dueDate && (
          <span
            className={`${badgeClass} ${
              overdue ? "bg-red-100 font-medium text-red-800" : "bg-slate-100 text-slate-700"
            }`}
          >
            {`期限: ${formatDate(task.dueDate)}${overdue ? "（期限切れ）" : ""}`}
          </span>
        )}
      </div>
    </article>
  );
}
