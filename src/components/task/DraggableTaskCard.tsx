import { useDraggable } from "@dnd-kit/core";
import { TaskCard } from "@/components/task/TaskCard";
import type { Task } from "@/types/task";

type DraggableTaskCardProps = {
  task: Task;
  today: string;
};

export function DraggableTaskCard({ task, today }: DraggableTaskCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
    data: { title: task.title, status: task.status },
    attributes: { roleDescription: "ドラッグ可能なタスク" },
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={`cursor-grab touch-manipulation rounded-lg select-none focus-visible:outline-2 focus-visible:outline-indigo-600 ${
        isDragging ? "opacity-40" : ""
      }`}
    >
      <TaskCard task={task} today={today} />
    </div>
  );
}
