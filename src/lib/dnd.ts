import type {
  Active,
  Announcements,
  KeyboardCoordinateGetter,
  Over,
  ScreenReaderInstructions,
} from "@dnd-kit/core";
import { COLUMNS, findColumn } from "@/lib/columns";
import type { TaskStatus } from "@/types/task";

/** ドロップ結果を移動内容に変換する。列の外に落とされた場合は null。 */
export function resolveDrop(
  active: Pick<Active, "id">,
  over: Pick<Over, "id"> | null,
): { taskId: string; status: TaskStatus } | null {
  const column = findColumn(over?.id);
  return column ? { taskId: String(active.id), status: column.status } : null;
}

/** 矢印キー1回で隣の列へ移動する。 */
export const columnCoordinateGetter: KeyboardCoordinateGetter = (
  event,
  { currentCoordinates, context: { over, active, droppableRects } },
) => {
  const step =
    event.code === "ArrowRight" || event.code === "ArrowDown"
      ? 1
      : event.code === "ArrowLeft" || event.code === "ArrowUp"
        ? -1
        : 0;
  if (step === 0) return undefined;
  event.preventDefault();

  const currentId = over?.id ?? active?.data.current?.status;
  const index = COLUMNS.findIndex(({ status }) => status === currentId);
  const from = COLUMNS[index];
  const to = COLUMNS[index + step];
  if (!from || !to) return undefined;

  const fromRect = droppableRects.get(from.status);
  const toRect = droppableRects.get(to.status);
  if (!fromRect || !toRect) return undefined;

  return {
    x: currentCoordinates.x + toRect.left - fromRect.left,
    y: currentCoordinates.y + toRect.top - fromRect.top,
  };
};

const titleOf = (active: Active) => active.data.current?.title ?? "";
const labelOf = (over: Over) => findColumn(over.id)?.label ?? "";

export const announcements: Announcements = {
  onDragStart: ({ active }) => `「${titleOf(active)}」を持ち上げました。`,
  onDragOver: ({ active, over }) =>
    over
      ? `「${titleOf(active)}」は${labelOf(over)}の列の上にあります。`
      : `「${titleOf(active)}」は列の外にあります。`,
  onDragEnd: ({ active, over }) =>
    over
      ? `「${titleOf(active)}」を${labelOf(over)}の列に置きました。`
      : `「${titleOf(active)}」の移動を取り消しました。`,
  onDragCancel: ({ active }) => `「${titleOf(active)}」の移動を取り消しました。`,
};

export const screenReaderInstructions: ScreenReaderInstructions = {
  draggable:
    "スペースキーまたはEnterキーで持ち上げ、矢印キーで列を移動し、もう一度スペースキーまたはEnterキーで置きます。Escapeキーで取り消します。",
};
