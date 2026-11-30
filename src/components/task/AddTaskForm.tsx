import { useId, useState, type FormEvent } from "react";
import type { NewTask } from "@/types/task";

type AddTaskFormProps = {
  onAdd: (task: NewTask) => void;
};

const fieldClass =
  "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-2 focus:outline-indigo-600";

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const id = useId();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const canSubmit = title.trim() !== "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    onAdd({ title, description });
    setTitle("");
    setDescription("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="タスクの追加"
      className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr_2fr_auto] md:items-start"
    >
      <div>
        <label htmlFor={`${id}-title`} className="text-sm font-medium">
          タイトル
        </label>
        <input
          id={`${id}-title`}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor={`${id}-description`} className="text-sm font-medium">
          説明
        </label>
        <textarea
          id={`${id}-description`}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          rows={2}
          className={fieldClass}
        />
      </div>
      <button
        type="submit"
        disabled={!canSubmit}
        className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 md:mt-7"
      >
        追加
      </button>
    </form>
  );
}
