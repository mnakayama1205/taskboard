import type { KeyboardCoordinateGetter } from "@dnd-kit/core";
import { describe, expect, it } from "vitest";
import { columnCoordinateGetter, resolveDrop } from "@/lib/dnd";

describe("resolveDrop", () => {
  it.each(["in-progress", "on-hold"])(
    "列 (%s) の上に落とすと、その列への移動になる",
    (status) => {
      expect(resolveDrop({ id: "a" }, { id: status })).toEqual({
        taskId: "a",
        status,
      });
    },
  );

  it("列の外や未知の場所に落とすと null を返す", () => {
    expect(resolveDrop({ id: "a" }, null)).toBeNull();
    expect(resolveDrop({ id: "a" }, { id: "unknown" })).toBeNull();
  });
});

describe("columnCoordinateGetter", () => {
  const droppableRects = new Map([
    ["todo", { left: 0, top: 100 }],
    ["in-progress", { left: 300, top: 100 }],
    ["on-hold", { left: 600, top: 100 }],
    ["done", { left: 900, top: 100 }],
  ]);

  function press(code: string, overId: string, rects = droppableRects) {
    return columnCoordinateGetter(new KeyboardEvent("keydown", { code }), {
      active: "a",
      currentCoordinates: { x: 10, y: 150 },
      context: { over: { id: overId }, active: null, droppableRects: rects },
    } as unknown as Parameters<KeyboardCoordinateGetter>[1]);
  }

  it("左右キーで隣の列へ移動する", () => {
    expect(press("ArrowRight", "todo")).toEqual({ x: 310, y: 150 });
    expect(press("ArrowLeft", "done")).toEqual({ x: -290, y: 150 });
  });

  it("保留は進行中と完了の間にある", () => {
    expect(press("ArrowRight", "in-progress")).toEqual({ x: 310, y: 150 });
    expect(press("ArrowRight", "on-hold")).toEqual({ x: 310, y: 150 });
    expect(press("ArrowLeft", "on-hold")).toEqual({ x: -290, y: 150 });
  });

  it("2段組みで次の段にある列へも移動する", () => {
    const twoRows = new Map([
      ["todo", { left: 0, top: 100 }],
      ["in-progress", { left: 300, top: 100 }],
      ["on-hold", { left: 0, top: 500 }],
      ["done", { left: 300, top: 500 }],
    ]);
    expect(press("ArrowRight", "in-progress", twoRows)).toEqual({ x: -290, y: 550 });
  });

  it("端の列より外や矢印以外のキーでは移動しない", () => {
    expect(press("ArrowLeft", "todo")).toBeUndefined();
    expect(press("ArrowRight", "done")).toBeUndefined();
    expect(press("KeyA", "todo")).toBeUndefined();
  });
});
