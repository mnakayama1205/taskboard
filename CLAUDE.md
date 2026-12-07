# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## コマンド

```bash
npm run dev          # 開発サーバー (Turbopack) http://localhost:3000
npm run build        # 本番ビルド (Turbopack)
npm run lint         # ESLint
npm run typecheck    # next typegen && tsc --noEmit
npm test             # Vitest を1回実行
npm run test:watch   # Vitest をウォッチモードで実行

npx vitest run src/lib/tasks.test.ts   # テストファイルを1つ実行
npx vitest run -t "テスト名の一部"        # 名前が一致するテストを実行
```

型チェックは `tsc` を直接使わず `npm run typecheck` を使う。`LayoutProps<"/">` などのグローバルなルート型は `next typegen` が生成する。

## アーキテクチャ

1ページ構成のカンバンボード（Next.js App Router、React 19、Tailwind 4、`@dnd-kit/core`）。バックエンドはなく、タスクはブラウザの localStorage に保存する。

ロジックから UI への層構成:

- `src/lib/` は React に依存しない。`taskStore.ts` 以外は純粋関数。`tasks.ts` はタスクの作成・列ごとの抽出・移動、`filter.ts` は検索とフィルター、`taskStorage.ts` は保存データの検証と変換を担う。`dnd.ts` はドラッグ結果を移動内容に変換し、キーボード操作の座標計算とスクリーンリーダー向けの文言も持つ。
- `src/lib/taskStore.ts` がタスクを保持し、localStorage への読み書きと別タブの変更の反映を担う。
- `src/hooks/useTasks.ts` がコンポーネントからタスクを扱う唯一の窓口。`useSyncExternalStore` でストアを購読し、検索・フィルターの条件も持つ。変更内容は `lib/tasks.ts` に委譲する。
- `src/components/Taskboard.tsx` が `"use client"` の境界。`useTasks` を `AddTaskForm`、`TaskFilterBar`、`Board` につなぎ、`useToday` の値を `Board` に渡す。配下のコンポーネントはデータとコールバックを props で受け取るため、個別のディレクティブは不要。

複数ファイルにまたがる仕様:

- 列の順序とラベルは `src/lib/columns.ts` の `COLUMNS` が定義し、列のドロップ先 ID には `TaskStatus` の値を使う。ステータスを追加するときは `src/types/task.ts`、`COLUMNS`、`Board.tsx` のグリッド列数クラスを更新する。
- 優先度の順序、ラベル、初期値は `src/lib/priorities.ts` が定義する。優先度を追加するときは `src/types/task.ts`、`PRIORITIES`、`TaskCard.tsx` の配色を更新する。
- `dueDate` は `YYYY-MM-DD` の文字列（未設定は空文字）で、`isOverdue` は文字列のまま比較する。今日の日付は `useToday` で取得し、`Taskboard` から `today` として props で渡す。プリレンダー時に現在日時を使わないよう、サーバー側の値は空文字にしている。
- 保存形式は `{ version: 1, tasks }`。読み込み時に検証し、不正なタスクは除く。`Task` の項目を変えるときは `taskStorage.ts` の検証も更新し、保存済みデータを読めるようにする。保存は effect ではなくストアの `update` だけで行う（ハイドレーション中の空の状態で上書きしないため）。`getSnapshot` は変更がない間、同じ参照を返す必要がある。
- `TaskFilter` の `null` は「すべて」、`assignee` の空文字は「未割り当て」。`Board` には絞り込み後のタスクを渡し、追加と移動は全タスクに対して行う。条件は保存しない。
- 配列の順序がそのまま表示順になる。`moveTask` は移動したタスクを末尾に追加し、変更がなければ元の配列をそのまま返す。列内の並べ替えはできない。
- ドラッグデータ（`title`、`status`）は `DraggableTaskCard` で設定し、`lib/dnd.ts` の読み上げ文言と `columnCoordinateGetter` が参照する。
- `Board` はマウス（5px 動かすと開始）、タッチ（長押しで開始し、スワイプはスクロールに使える）、キーボード（矢印キー1回で1列移動）のセンサーを使い分ける。SSR とクライアントで ARIA 属性を一致させるため、`DndContext` の `id` は固定している。
- `generateId` が `crypto.randomUUID` を使わないのは意図的（HTTPS か localhost でしか使えないため）。

`next.config.ts` は `cacheComponents` と `partialPrefetching` を有効にしている。Tailwind は `@tailwindcss/turbopack` ローダーで処理する（PostCSS 設定はない）。

## 規約

- UI の文言、ARIA ラベル、コードコメント、テスト名は日本語で書く。
- `src/` 配下の import には `@/` エイリアスを使う。エイリアスは `tsconfig.json` と `vitest.config.mts` の両方で定義している。
- テストは対象ファイルの隣に `*.test.ts(x)` として置き、jsdom 上で実行する。Vitest のグローバル API は無効なので、`it` や `expect` は `vitest` から import する。コンポーネントのテストはアクセシブルなロールとラベルで要素を取得するため、ARIA の変更で失敗することがある。
