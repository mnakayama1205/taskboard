import { describe, expect, it } from "vitest";
import { formatDate, isDateString, toDateString } from "@/lib/dates";

describe("toDateString", () => {
  it("ローカルの日付を YYYY-MM-DD にする", () => {
    expect(toDateString(new Date(2026, 0, 5, 0, 0))).toBe("2026-01-05");
    expect(toDateString(new Date(2026, 11, 31, 23, 59))).toBe("2026-12-31");
  });
});

describe("formatDate", () => {
  it("スラッシュ区切りで表示する", () => {
    expect(formatDate("2026-12-10")).toBe("2026/12/10");
  });
});

describe("isDateString", () => {
  it.each(["2026-12-10", "0001-01-01"])("YYYY-MM-DD 形式 (%j) なら true", (value) => {
    expect(isDateString(value)).toBe(true);
  });

  it.each(["", "10000-01-01", "2026-1-5", "2026/12/10", "明日", " 2026-12-10"])(
    "それ以外 (%j) なら false",
    (value) => {
      expect(isDateString(value)).toBe(false);
    },
  );
});
