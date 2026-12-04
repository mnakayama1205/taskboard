/** ローカルの日付を YYYY-MM-DD にする。toISOString は UTC の日付になるため使用しない */
export function toDateString(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** YYYY-MM-DD を表示用の YYYY/MM/DD にする。 */
export function formatDate(dateString: string): string {
  return dateString.replaceAll("-", "/");
}

/**
 * 年が4桁の YYYY-MM-DD 形式なら true。保存データの検証とタスク作成で同じ基準を使う。
 * 期限は文字列のまま比較するため、5桁以上の年は受け付けない（"10000-01-01" < "2026-12-10" になる）
 */
export function isDateString(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}
