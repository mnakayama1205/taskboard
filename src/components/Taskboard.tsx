"use client";

import { Board } from "@/components/board/Board";
import { AddTaskForm } from "@/components/task/AddTaskForm";
import { useTasks } from "@/hooks/useTasks";

export function Taskboard() {
  const { tasks, addTask, moveTask } = useTasks();

  return (
    <div className="flex flex-col gap-6">
      <AddTaskForm onAdd={addTask} />
      <Board tasks={tasks} onMove={moveTask} />
    </div>
  );
}
