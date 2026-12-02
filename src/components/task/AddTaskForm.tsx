import { useId, useRef, useState, type FormEvent } from "react";
import { fieldClass } from "@/components/task/fieldClass";
import { DEFAULT_PRIORITY, findPriority, PRIORITIES } from "@/lib/priorities";
import type { NewTask, TaskPriority } from "@/types/task";

type AddTaskFormProps = {
  onAdd: (task: NewTask) => void;
};

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const id = useId();
  const titleRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState<TaskPriority>(DEFAULT_PRIORITY);
  const [dueDate, setDueDate] = useState("");
  const canSubmit = title.trim() !== "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmit) return;
    onAdd({ title, description, assignee, priority, dueDate });
    setTitle("");
    setDescription("");
    setAssignee("");
    setPriority(DEFAULT_PRIORITY);
    setDueDate("");
    // 送信後は追加ボタンが無効になりフォーカスが失われるため、続けて入力できるようタイトルへ戻す
    titleRef.current?.focus();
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
          ref={titleRef}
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
      <div className="grid gap-4 sm:grid-cols-3 md:col-span-2 md:col-start-1">
        <div>
          <label htmlFor={`${id}-assignee`} className="text-sm font-medium">
            担当者
          </label>
          <input
            id={`${id}-assignee`}
            value={assignee}
            onChange={(event) => setAssignee(event.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={`${id}-priority`} className="text-sm font-medium">
            優先度
          </label>
          <select
            id={`${id}-priority`}
            value={priority}
            onChange={(event) =>
              setPriority(findPriority(event.target.value)?.priority ?? DEFAULT_PRIORITY)
            }
            className={fieldClass}
          >
            {PRIORITIES.map(({ priority, label }) => (
              <option key={priority} value={priority}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-due-date`} className="text-sm font-medium">
            期限
          </label>
          <input
            id={`${id}-due-date`}
            type="date"
            // 期限は文字列のまま比較するため、年を4桁に制限する
            max="9999-12-31"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className={fieldClass}
          />
        </div>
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
