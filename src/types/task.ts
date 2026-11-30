export type TaskStatus = "todo" | "in-progress" | "on-hold" | "done";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
};

export type NewTask = Pick<Task, "title" | "description">;
