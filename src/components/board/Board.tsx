import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { useState } from "react";
import { Column } from "@/components/board/Column";
import { TaskCard } from "@/components/task/TaskCard";
import { COLUMNS } from "@/lib/columns";
import {
  announcements,
  columnCoordinateGetter,
  resolveDrop,
  screenReaderInstructions,
} from "@/lib/dnd";
import { getTasksByStatus } from "@/lib/tasks";
import type { Task, TaskStatus } from "@/types/task";

type BoardProps = {
  tasks: Task[];
  today: string;
  emptyMessage: string;
  onMove: (taskId: string, status: TaskStatus) => void;
};

export function Board({ tasks, today, emptyMessage, onMove }: BoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeTask = tasks.find((task) => task.id === activeId);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    // 長押しでドラッグを開始し、通常のスワイプはスクロールに使えるようにする
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, { coordinateGetter: columnCoordinateGetter }),
  );

  function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveId(null);
    const drop = resolveDrop(active, over);
    if (drop) onMove(drop.taskId, drop.status);
  }

  return (
    // id を固定し、SSR とクライアントで aria 属性の値を一致させる
    <DndContext
      id="taskboard"
      sensors={sensors}
      accessibility={{ announcements, screenReaderInstructions }}
      onDragStart={({ active }) => setActiveId(String(active.id))}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {COLUMNS.map((column) => (
          <Column
            key={column.status}
            column={column}
            tasks={getTasksByStatus(tasks, column.status)}
            today={today}
            emptyMessage={emptyMessage}
          />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        {activeTask && <TaskCard task={activeTask} today={today} />}
      </DragOverlay>
    </DndContext>
  );
}
