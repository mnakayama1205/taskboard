import { act, renderHook } from "@testing-library/react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useToday } from "@/hooks/useToday";

describe("useToday", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date(2026, 11, 10, 23, 59, 30) });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("今日の日付を返し、日付が変わると更新される", () => {
    const { result } = renderHook(() => useToday());
    expect(result.current).toBe("2026-12-10");

    act(() => vi.advanceTimersByTime(60_000));
    expect(result.current).toBe("2026-12-11");
  });

  it("アンマウントするとタイマーを解除する", () => {
    const { unmount } = renderHook(() => useToday());
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("サーバー側では空文字を返す", () => {
    const Today = () => `今日: [${useToday()}]`;
    expect(renderToString(createElement(Today))).toBe("今日: []");
  });
});
