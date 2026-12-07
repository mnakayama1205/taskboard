# ARCHITECTURE

TaskBoard は 1 ページ構成のカンバンボードです（Next.js App Router、React 19、Tailwind CSS 4、`@dnd-kit/core`）。バックエンドはなく、タスクはブラウザの localStorage に保存します。

## 全体像

```
src/app/page.tsx (Server Component)
└─ Taskboard ("use client" の境界)
   ├─ useTasks ──────────── taskStore ── taskStorage ── localStorage
   │    │                      ▲  (storage イベントで別タブの変更を反映)
   │    └─ lib/tasks, lib/filter（純粋関数）
   ├─ useToday（今日の日付）
   ├─ AddTaskForm      → addTask
   ├─ TaskFilterBar    → setFilter
   └─ Board (DndContext)
        └─ Column × 4 (useDroppable)
             └─ DraggableTaskCard (useDraggable)
                  └─ TaskCard
```

依存の向きは「UI → hooks → lib → types」の一方向です。`src/lib/` は React に依存しません。

## 主要コンポーネント

### 1. `Taskboard`（`src/components/Taskboard.tsx`）

アプリのルートとなるクライアントコンポーネントで、`"use client"` の境界はここだけです。`useTasks` と `useToday` から状態を受け取り、`AddTaskForm`・`TaskFilterBar`・`Board` に props で渡します。

- 絞り込み後のタスク（`visibleTasks`）を `Board` に渡し、担当者の候補と件数は全タスク（`tasks`）から計算します。
- 保存に失敗したとき（`saveFailed`）は `role="alert"` の警告を表示します。
- 空の列に出す文言を、フィルターの有無で切り替えます。

### 2. `taskStore`（`src/lib/taskStore.ts`）

タスクの唯一の情報源となる外部ストアです。`useSyncExternalStore` で購読する前提で作られています。

- `getSnapshot`: 初回だけ localStorage から読み込み、以降は変更があるまで**同じ参照**を返します（参照が毎回変わると無限に再レンダーされるため）。
- `update(updater)`: 新しい配列を計算し、元の配列と同一なら何もしません。変わった場合だけ保存して購読者に通知します。保存は effect ではなくここだけで行うため、ハイドレーション中の空の状態で保存データを上書きすることはありません。
- `subscribe`: 購読者がいる間だけ `window` の `storage` イベントを監視し、別タブの変更を反映します。
- localStorage の例外（プライベートモードや容量超過など）を捕捉し、`saveFailed` フラグとして UI に伝えます。

### 3. `taskStorage`（`src/lib/taskStorage.ts`）

保存データの検証と変換を担う純粋関数群です。

- 保存形式は `{ version: 1, tasks }`、キーは `taskboard:tasks` です。
- `parseTasks`: JSON の破損、バージョンの不一致、不正なタスク、重複した ID を除き、読み取れたタスクだけを返します。読み取れない場合は例外を投げず空配列を返します。
- 前後の空白は作成時と同じ基準で除きます。以前の仕様で保存された 5 桁以上の年の期限は、タスクごと捨てずに期限だけを未設定にします。
- `Task` の項目を変えるときはここの検証も更新する必要があります。

### 4. `useTasks`（`src/hooks/useTasks.ts`）

コンポーネントからタスクを扱う唯一の窓口となるカスタムフックです。

- コンポーネントごとに `createTaskStore()` でストアを作り、`useSyncExternalStore` で購読します。サーバー側のスナップショットは空（`EMPTY_SNAPSHOT`）なので、プリレンダーとハイドレーションの結果が一致します。
- 検索とフィルターの条件（`TaskFilter`）を `useState` で持ちます。条件は保存しません。
- `addTask` と `moveTask` の中身は `lib/tasks.ts` の純粋関数に任せ、結果を `store.update` に渡すだけです。

### 5. `Board`（`src/components/board/Board.tsx`）

ドラッグ&ドロップでタスクの列を移すボード本体です。`DndContext` を持ち、`COLUMNS` の順に `Column` を並べます。

- センサーは入力方法ごとに使い分けます。マウスは 5px 動かすと開始、タッチは長押し（200ms）で開始してスワイプはスクロールに使え、キーボードは矢印キー 1 回で 1 列移動します。
- ドロップの結果は `lib/dnd.ts` の `resolveDrop` が `{ taskId, status }` に変換し、`onMove` に渡します。
- ドラッグ中のカードは `DragOverlay` に描画します。
- SSR とクライアントで ARIA 属性を一致させるため、`DndContext` の `id` は `"taskboard"` に固定しています。

### 6. `Column` と `DraggableTaskCard`（`src/components/board/Column.tsx`、`src/components/task/DraggableTaskCard.tsx`）

- `Column` は `useDroppable` のドロップ先です。ID には `TaskStatus` の値（`todo` など）を使います。見出しと件数を表示し、ドラッグ中のタスクが上にあるときは背景色を変えます。
- `DraggableTaskCard` は `useDraggable` で `TaskCard` を包みます。ドラッグデータの `title` と `status` は、スクリーンリーダー向けの読み上げ文言とキーボード操作の座標計算（`lib/dnd.ts`）が参照します。

### 7. `TaskCard`（`src/components/task/TaskCard.tsx`）

1 件のタスクを表示するコンポーネントです。ドラッグの処理は持たないため、`DragOverlay` からも再利用できます。

- タイトル・説明・優先度・担当者・期限を表示します。優先度の配色は `priorityClasses` で定義します。
- `isOverdue(task, today)` が true の場合は期限を赤くし、「（期限切れ）」と表示します。

### 8. `AddTaskForm` と `TaskFilterBar`（`src/components/task/`）

- `AddTaskForm`: タイトル（必須）・説明・担当者・優先度・期限を入力するフォームです。タイトルが空白だけのときは送信できません。送信後は入力欄を初期化し、続けて入力できるようタイトルにフォーカスを戻します。
- `TaskFilterBar`: キーワード検索、担当者、優先度でタスクを絞り込むバーで、「N件中M件を表示」のように件数も表示します。検索の対象はタイトルと説明で、大文字・小文字と全角・半角の違いは区別しません（NFKC で正規化）。「条件をクリア」で `EMPTY_FILTER` に戻します。`<select>` の値では「すべて」を `all`、担当者を `name:<名前>` で表し、`all` という名前の担当者と区別します。

### 9. ドメインロジック（`src/lib/`）

React に依存しない純粋関数です。対象ファイルの隣にユニットテストがあります。

| ファイル | 役割 |
| --- | --- |
| `tasks.ts` | `createTask`（入力の正規化と ID の生成）、`getTasksByStatus`、`moveTask`（移動先の列の末尾へ移す。変更がなければ元の配列を返す）、`isOverdue` |
| `filter.ts` | `filterTasks`、`isFilterActive`、`getAssignees`、`EMPTY_FILTER` |
| `columns.ts` | 列の順序とラベル（`COLUMNS`）、`findColumn` |
| `priorities.ts` | 優先度の順序とラベル（`PRIORITIES`）、初期値、`findPriority` |
| `dates.ts` | `YYYY-MM-DD` の生成・検証・表示用の整形 |
| `dnd.ts` | ドロップ結果の変換、キーボード操作の座標計算、スクリーンリーダー向けの文言 |

### 10. `useToday`（`src/hooks/useToday.ts`）

今日の日付を `YYYY-MM-DD` で返すフックです。`useSyncExternalStore` と 60 秒ごとのタイマーで日付の変化に追従します。プリレンダー時の日付が HTML に残らないよう、サーバー側の値は空文字です（`isOverdue` は `today` が空文字のとき false を返します）。

## データの流れ

1. **読み込み**: 最初のクライアント側のレンダーで `getSnapshot` が `localStorage` から読み込み、`parseTasks` で検証します。
2. **追加・移動**: UI のコールバックから `useTasks` → `lib/tasks.ts` で新しい配列を計算 → `store.update` が保存して通知 → 再レンダーします。
3. **別タブの変更**: `storage` イベント → 読み込み直し → 通知します。
4. **表示**: `filterTasks` で絞り込み → `getTasksByStatus` で列ごとに分けます。配列の順序がそのまま表示順です。

## 型（`src/types/task.ts`）

- `TaskStatus`: `"todo" | "in-progress" | "on-hold" | "done"`
- `TaskPriority`: `"high" | "medium" | "low"`
- `Task`: `id`、`title`、`description`、`assignee`（未設定は空文字）、`priority`、`dueDate`（`YYYY-MM-DD`、未設定は空文字）、`status`
- `TaskFilter`: `assignee` と `priority` の `null` は「すべて」、`assignee` の空文字は「未割り当て」です。

## 変更するときの注意

- **ステータスを追加する**: `types/task.ts`、`lib/columns.ts` の `COLUMNS`、`Board.tsx` のグリッド列数クラスを更新します。
- **優先度を追加する**: `types/task.ts`、`lib/priorities.ts` の `PRIORITIES`、`TaskCard.tsx` の配色を更新します。
- **`Task` の項目を変える**: `taskStorage.ts` の検証も更新し、保存済みのデータを読めるようにします。
