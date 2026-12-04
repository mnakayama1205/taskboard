import { describe, expect, it } from "vitest";
import { COLUMNS, findColumn } from "@/lib/columns";

describe("列の定義", () => {
  it("未着手・進行中・保留・完了の順に並ぶ", () => {
    expect(COLUMNS.map(({ label }) => label)).toEqual([
      "未着手",
      "進行中",
      "保留",
      "完了",
    ]);
  });

  it("ドロップ先 ID として使うステータスに重複がない", () => {
    const statuses = COLUMNS.map(({ status }) => status);
    expect(new Set(statuses).size).toBe(statuses.length);
  });
});

describe("findColumn", () => {
  it("ステータスに一致する列を返す", () => {
    expect(findColumn("in-progress")).toEqual({
      status: "in-progress",
      label: "進行中",
    });
  });

  it("すべての列をステータスから取得できる", () => {
    for (const column of COLUMNS) {
      expect(findColumn(column.status)).toBe(column);
    }
  });

  it.each([["unknown"], [""], [0], [null], [undefined]])(
    "未知の値 %j には undefined を返す",
    (value) => {
      expect(findColumn(value)).toBeUndefined();
    },
  );
});
