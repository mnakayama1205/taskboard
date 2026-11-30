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

1ページ構成のカンバンボード（Next.js App Router、React 19、Tailwind 4、`@dnd-kit/core`）。バックエンドも永続化もなく、タスクの状態はメモリ上にあるためリロードすると消える。

ロジックから UI への層構成:

- `src/lib/` は React の状態を持たない純粋関数。`tasks.ts` はタスクの作成・絞り込み・移動を担う。`dnd.ts` はドラッグ結果を移動内容に変換し、キーボード操作の座標計算とスクリーンリーダー向けの文言も持つ。
- `src/hooks/useTasks.ts` がタスクの状態を持つ唯一の場所で、変更内容は `lib/tasks.ts` に委譲する。
- `src/components/Taskboard.tsx` が `"use client"` の境界。`useTasks` を `AddTaskForm` と `Board` につなぐ。配下のコンポーネントはデータとコールバックを props で受け取るため、個別のディレクティブは不要。

複数ファイルにまたがる仕様:

- 列の順序とラベルは `src/lib/columns.ts` の `COLUMNS` が定義し、列のドロップ先 ID には `TaskStatus` の値を使う。ステータスを追加するときは `src/types/task.ts`、`COLUMNS`、`Board.tsx` のグリッド列数クラスを更新する。
- 配列の順序がそのまま表示順になる。`moveTask` は移動したタスクを末尾に追加し、変更がなければ元の配列をそのまま返す。列内の並べ替えはできない。
- ドラッグデータ（`title`、`status`）は `DraggableTaskCard` で設定し、`lib/dnd.ts` の読み上げ文言と `columnCoordinateGetter` が参照する。
- `Board` はマウス（5px 動かすと開始）、タッチ（長押しで開始し、スワイプはスクロールに使える）、キーボード（矢印キー1回で1列移動）のセンサーを使い分ける。SSR とクライアントで ARIA 属性を一致させるため、`DndContext` の `id` は固定している。
- `generateId` が `crypto.randomUUID` を使わないのは意図的（HTTPS か localhost でしか使えないため）。

`next.config.ts` は `cacheComponents` と `partialPrefetching` を有効にしている。Tailwind は `@tailwindcss/turbopack` ローダーで処理する（PostCSS 設定はない）。

## 規約

- UI の文言、ARIA ラベル、コードコメント、テスト名は日本語で書く。
- `src/` 配下の import には `@/` エイリアスを使う。エイリアスは `tsconfig.json` と `vitest.config.mts` の両方で定義している。
- テストは対象ファイルの隣に `*.test.ts(x)` として置き、jsdom 上で実行する。Vitest のグローバル API は無効なので、`it` や `expect` は `vitest` から import する。コンポーネントのテストはアクセシブルなロールとラベルで要素を取得するため、ARIA の変更で失敗することがある。
