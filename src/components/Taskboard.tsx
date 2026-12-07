"use client";

import { Board } from "@/components/board/Board";
import { AddTaskForm } from "@/components/task/AddTaskForm";
import { TaskFilterBar } from "@/components/task/TaskFilterBar";
import { useTasks } from "@/hooks/useTasks";
import { useToday } from "@/hooks/useToday";
import { getAssignees, isFilterActive } from "@/lib/filter";
abc

export function Taskboard() {
  const { tasks, visibleTasks, saveFailed, filter, setFilter, addTask, moveTask } =
    useTasks();
  const today = useToday();

  return (
    <div className="flex flex-col gap-6">
      {saveFailed && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800"
        >
          タスクを保存できませんでした。このままページを再読み込みすると、直前の変更が失われます。
        </p>
      )}
      <AddTaskForm onAdd={addTask} />
      <TaskFilterBar
        filter={filter}
        assignees={getAssignees(tasks)}
        totalCount={tasks.length}
        visibleCount={visibleTasks.length}
        onChange={setFilter}
      />
      <Board
        tasks={visibleTasks}
        today={today}
        emptyMessage={
          isFilterActive(filter)
            ? "条件に一致するタスクはありません"
            : "タスクはありません"
        }
        onMove={moveTask}
      />
    </div>
  );
}
