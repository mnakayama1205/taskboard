diff を読み、リポジトリの設定も一部確認しました（`.gitignore`、`.claude/settings.local.json`、`useTaskBoard` の有無）。typecheck、lint、テストは実行していません。

## 🔴 PR の範囲・リポジトリ衛生（マージ前に対応したいもの）

- **`.playwright-mcp/` のログ・スナップショット・PNG がコミットされている**
  - `.gitignore` に入っていないため、ブラウザ確認のたびに増えます。
  - `.gitignore` に `.playwright-mcp/` を追加し、コミットから外すことを推奨します。
- **機能と無関係なファイルが混ざっている**
  - `reports/最新 AI ニュース 2026年12月.md` と `research_notes/` 配下5ファイル（約900行）は、カンバン機能とは関係のない AI ニュースの調査メモです。
  - 別リポジトリか別 PR に分けるべきです。レビューの対象がぼやけ、履歴にも残り続けます。
- **ツール設定（`.claude/`、`taskboard-toolkit/`、`.mcp.json`）とアプリの機能変更が同じ PR に入っている**
  - 担当者・優先度・期限・検索・永続化の機能と、開発ツール設定は PR を分けた方がレビューしやすくなります。

## 🟠 Claude Code のツール設定

- **コミットしたフックがチームでは動かない**
  - フックを登録しているのは `.claude/settings.local.json` だけです。このファイルはグローバルの gitignore で除外されています。
  - そのため `.claude/hooks/*.sh` をコミットしても、他のメンバーの環境ではフックが発火しません。
  - 共有したい場合は `.claude/settings.json` に登録するか、プラグイン側（`taskboard-toolkit/hooks/hooks.json`）に一本化してください。
- **`check-after-edit.sh` が失敗しても Claude に伝わらない**
  - `npm run lint && npm test` が失敗したときの終了コードは 1 です。PostToolUse フックで Claude に stderr を返すのは exit 2 のときだけです。
  - そのため lint やテストの失敗は Claude に届かず、チェックが実質的に機能しません。
  - また、`.ts` を1回編集するたびにテスト全体が走るので遅くなります。
  - 修正案: 失敗時に `exit 2` で終了し、出力を stderr に出す。テストは `vitest related "$changed_file" --run` などで関係するものに絞る。
- **`block-dangerous-command.sh` の正規表現に漏れと誤検知がある**
  - 漏れ: `rm -fr`、`rm -r -f`、`git push -f`、`git push --force-with-lease` を素通しします。
  - 誤検知: `sudo` に単語境界がないため、`pseudo` のような文字列を含むだけでブロックされます。
  - 修正案: `\bsudo\b` のように単語境界を付け、`-f` の短縮形も対象に加える。
- **SKILL.md の手順が実在しないフックを指している**
  - 手順3の「`useTaskBoard` に状態管理を集約する」の `useTaskBoard` は存在しません（実際は `useTasks`）。
  - さらに CLAUDE.md の方針では、状態は `lib/taskStore.ts` と `lib/tasks.ts` に置くことになっており、手順と食い違っています。
  - 「Playwrite」は「Playwright」の誤記です。
- **`.claude/` と `taskboard-toolkit/` で同じ内容を重複して持っている**
  - エージェント、フック、スキル、MCP 設定がまったく同じ内容で2か所にあり、片方だけ修正されてずれていく恐れがあります。
  - あわせて、プラグイン内スクリプトの先頭コメントが `.claude/hooks/...` のままになっています。
- **`plugin.json` の `author.name: "Your Team"` がテンプレートのまま**
- **`.mcp.json` の `@playwright/mcp@latest` がバージョン固定されていない**
  - 起動のたびに最新版を取得するため、供給網リスクと再現性の面で、バージョンを固定することを推奨します。
- **`typescript-reviewer.md` の型名が実際と違う**
  - 型名を `Priority` と書いていますが、実際の型は `TaskPriority` です（軽微）。

## 🟡 アプリコード

- **保存失敗中に別タブで変更があると、未保存の変更が消え、警告も消える**（`src/lib/taskStore.ts` の `handleStorage`）
  - 起き方: 容量超過などで `saveFailed: true` になる → 画面上ではタスクを操作し続ける → 別タブが保存して `storage` イベントが届く。
  - このとき `snapshot = load()` で保存済みデータに置き換わります。その結果、メモリ上にしかない変更が黙って失われ、`saveFailed` も `false` に戻って警告が消えます。
  - 修正案（いずれか）:
    - `saveFailed` の間は警告を消さず、「別タブの変更で上書きされた」ことを知らせる。
    - 再読み込みの前に、メモリ上のタスクの保存を再試行する。
- **`useTasks` がコンポーネントごとに別のストアを作っている**（`useState(createTaskStore)`）
  - `storage` イベントは同じタブでは発火しません。そのため、将来 `useTasks` を2か所以上で使うと、同じタブ内でも状態が同期されません。
  - 今は `Taskboard` だけが使っているので問題は起きていません。ただし ARCHITECTURE.md の「唯一の情報源」という説明とは食い違っています。
  - 対応案: モジュールで1つだけストアを持つ形にするか、制約としてコメントに残す。
- **ドラッグ中のタスクが絞り込みで消えるとオーバーレイも消える**（`Board.tsx`）
  - `activeTask` は絞り込み後の `tasks` から探しています。ドラッグ中に別タブの変更などでそのタスクが絞り込みから外れると、`DragOverlay` が消えます。
  - 影響はまれで、軽微です。
- **`visibleTasks` が毎レンダーで計算される**（`useTasks.ts`）
  - `filterTasks` は毎回 NFKC 正規化を全タスクに対して行います。今の規模なら問題ありませんが、`useMemo` で `tasks` と `filter` に依存させておくと安心です（軽微）。

## ✅ 良い点

- `getSnapshot` は変更がない間、同じ参照を返します。保存も effect ではなく `update` だけで行っています。サーバーのスナップショットを空にして、ハイドレーションの不一致を防ぐ点も CLAUDE.md の方針どおりです。
- `parseDueDate` は、以前の仕様で保存された5桁年の期限を、タスクを捨てずに期限だけ未設定にします。後方互換への配慮が丁寧です。
- `TaskFilterBar` は担当者の値に `name:` 接頭辞を付け、「all」という名前の担当者と「すべて」を区別しています。この境界ケースはテストでも押さえています。

`★ Insight ─────────────────────────────────────`
- **`storage` イベントは「他のタブ」でしか発火しない**: 自分のタブで `setItem` しても、自分には通知されません。今回の実装は、同じタブでの変更を `update` の `notify()` で、他のタブの変更を `storage` イベントで反映しています。ストアがインスタンスごとに分かれていると、その間の変更を伝える経路がなくなります。
- **Claude Code フックの終了コード**: PreToolUse でも PostToolUse でも、Claude に stderr を返すのは **exit 2** のときだけです。`cmd1 && cmd2` の失敗は通常 exit 1 になるため、「チェックは走っているのに Claude には届かない」という状態になりがちです。
- **`settings.local.json` は個人用**: 慣習としても、今回の環境（グローバルの gitignore）でも共有されないファイルです。チームで共有したいフックは `settings.json` かプラグインに登録します。
`─────────────────────────────────────────────────`

指摘のうち、どれかを修正しましょうか（例: `.gitignore` の追加、フックスクリプトの修正、`taskStore` の保存失敗時の扱い）。
