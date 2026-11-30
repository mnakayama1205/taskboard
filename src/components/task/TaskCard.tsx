import type { Task } from "@/types/task";

type TaskCardProps = {
  task: Pick<Task, "title" | "description">;
};

export function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <h3 className="font-medium break-words text-slate-900">{task.title}</h3>
      {task.description && (
        <p className="mt-1 text-sm break-words whitespace-pre-wrap text-slate-600">
          {task.description}
        </p>
      )}
    </article>
  );
}
