import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taskboard",
  description: "カンバン方式のタスク管理アプリ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
