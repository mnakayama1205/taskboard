import { useSyncExternalStore } from "react";
import { toDateString } from "@/lib/dates";

const CHECK_INTERVAL_MS = 60_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, CHECK_INTERVAL_MS);
  return () => clearInterval(timer);
}

const getSnapshot = () => toDateString(new Date());

// プリレンダー時の日付が HTML に残らないよう、サーバー側では空文字にする
const getServerSnapshot = () => "";

/** 今日の日付を YYYY-MM-DD で返す。日付が変わると更新される。 */
export function useToday(): string {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
