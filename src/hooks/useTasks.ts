import { useState } from "react";
import { createTask, moveTask } from "@/lib/tasks";
import type { NewTask, Task, TaskStatus } from "@/types/task";

export function useTasks(initialTasks: Task[] = []) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  return {
    tasks,
    addTask: (input: NewTask) => {
      const task = createTask(input);
      if (task) setTasks((current) => [...current, task]);
    },
    moveTask: (id: string, status: TaskStatus) =>
      setTasks((current) => moveTask(current, id, status)),
  };
}
