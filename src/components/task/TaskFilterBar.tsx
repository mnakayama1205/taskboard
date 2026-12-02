import { useId } from "react";
import { fieldClass } from "@/components/task/fieldClass";
import { EMPTY_FILTER, isFilterActive } from "@/lib/filter";
import { findPriority, PRIORITIES } from "@/lib/priorities";
import type { TaskFilter } from "@/types/task";

type TaskFilterBarProps = {
  filter: TaskFilter;
  assignees: string[];
  totalCount: number;
  visibleCount: number;
  onChange: (filter: TaskFilter) => void;
};

const ALL = "all";

// 「all」という名前の担当者と区別するため、名前には接頭辞を付ける
const NAME_PREFIX = "name:";
const toAssigneeValue = (assignee: string | null) =>
  assignee === null ? ALL : `${NAME_PREFIX}${assignee}`;
const fromAssigneeValue = (value: string) =>
  value === ALL ? null : value.slice(NAME_PREFIX.length);

export function TaskFilterBar({
  filter,
  assignees,
  totalCount,
  visibleCount,
  onChange,
}: TaskFilterBarProps) {
  const id = useId();
  // 別タブの変更で一覧から消えても、選択中の担当者は候補に残す
  const options =
    filter.assignee && !assignees.includes(filter.assignee)
      ? [...assignees, filter.assignee]
      : assignees;

  return (
    <section
      aria-label="検索とフィルター"
      className="rounded-xl border border-slate-200 bg-white p-4"
    >
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
        <div className="min-w-0 sm:col-span-2 md:col-span-1">
          <label htmlFor={`${id}-query`} className="text-sm font-medium">
            タイトル・説明を検索
          </label>
          <input
            id={`${id}-query`}
            type="search"
            value={filter.query}
            onChange={(event) => onChange({ ...filter, query: event.target.value })}
            className={fieldClass}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-assignee`} className="text-sm font-medium">
            担当者で絞り込み
          </label>
          <select
            id={`${id}-assignee`}
            value={toAssigneeValue(filter.assignee)}
            onChange={(event) =>
              onChange({ ...filter, assignee: fromAssigneeValue(event.target.value) })
            }
            className={fieldClass}
          >
            <option value={ALL}>すべて</option>
            <option value={toAssigneeValue("")}>未割り当て</option>
            {options.map((assignee) => (
              <option key={assignee} value={toAssigneeValue(assignee)}>
                {assignee}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-priority`} className="text-sm font-medium">
            優先度で絞り込み
          </label>
          <select
            id={`${id}-priority`}
            value={filter.priority ?? ALL}
            onChange={(event) =>
              onChange({
                ...filter,
                priority: findPriority(event.target.value)?.priority ?? null,
              })
            }
            className={fieldClass}
          >
            <option value={ALL}>すべて</option>
            {PRIORITIES.map(({ priority, label }) => (
              <option key={priority} value={priority}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p role="status" aria-label="表示件数" className="text-sm text-slate-600">
          {`${totalCount}件中${visibleCount}件を表示`}
        </p>
        <button
          type="button"
          disabled={!isFilterActive(filter)}
          onClick={() => onChange(EMPTY_FILTER)}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-600"
        >
          条件をクリア
        </button>
      </div>
    </section>
  );
}
