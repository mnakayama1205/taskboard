import { useDroppable } from "@dnd-kit/core";
import { DraggableTaskCard } from "@/components/task/DraggableTaskCard";
import type { ColumnDefinition } from "@/lib/columns";
import type { Task } from "@/types/task";

type ColumnProps = {
  column: ColumnDefinition;
  tasks: Task[];
  today: string;
  emptyMessage: string;
};

export function Column({ column, tasks, today, emptyMessage }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.status });

  return (
    <section
      ref={setNodeRef}
      aria-label={column.label}
      className={`flex min-h-48 min-w-0 flex-col rounded-xl p-3 transition-colors md:min-h-96 ${
        isOver ? "bg-indigo-100" : "bg-slate-200/60"
      }`}
    >
      <header className="mb-3 flex items-center justify-between px-1">
        <h2 className="font-semibold">{column.label}</h2>
        <span
          aria-label={`${tasks.length}件`}
          role="img"
          className="rounded-full bg-white px-2 text-sm text-slate-600 tabular-nums"
        >
          {tasks.length}
        </span>
      </header>
      {tasks.length === 0 ? (
        <p className="px-1 text-sm text-slate-600">{emptyMessage}</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <DraggableTaskCard task={task} today={today} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
