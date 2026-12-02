import { describe, expect, it } from "vitest";
import { DEFAULT_PRIORITY, findPriority, PRIORITIES } from "@/lib/priorities";

describe("優先度の定義", () => {
  it("高・中・低の順に並び、初期値は中", () => {
    expect(PRIORITIES.map(({ label }) => label)).toEqual(["高", "中", "低"]);
    expect(findPriority(DEFAULT_PRIORITY)?.label).toBe("中");
  });

  it("未知の値には undefined を返す", () => {
    expect(findPriority("unknown")).toBeUndefined();
  });
});
