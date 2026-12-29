import { describe, expect, it } from "vitest";

import {
  clampPosition,
  knobPositions,
  snapPosition,
  snapValue,
  viewForPosition,
} from "./stage-math";

describe("clampPosition", () => {
  it("clamps both edges to 0–100", () => {
    expect(clampPosition(-20, 140)).toEqual({ a: 0, b: 100 });
    expect(clampPosition(42, 58)).toEqual({ a: 42, b: 58 });
  });

  it("keeps a <= b", () => {
    expect(clampPosition(70, 30)).toEqual({ a: 70, b: 70 });
    expect(clampPosition(33, 67)).toEqual({ a: 33, b: 67 });
  });
});

describe("snapPosition", () => {
  it("snaps values under 5 and over 95", () => {
    expect(snapValue(4.9)).toBe(0);
    expect(snapValue(5)).toBe(5);
    expect(snapValue(95)).toBe(95);
    expect(snapValue(95.1)).toBe(100);
  });

  it("snaps both edges and keeps a <= b", () => {
    expect(snapPosition(3, 97)).toEqual({ a: 0, b: 100 });
    expect(snapPosition(97, 3)).toEqual({ a: 100, b: 100 });
    expect(snapPosition(20, 80)).toEqual({ a: 20, b: 80 });
  });
});

describe("viewForPosition", () => {
  it("maps full-layer positions to their views", () => {
    expect(viewForPosition(100, 100)).toBe("draw");
    expect(viewForPosition(0, 100)).toBe("wire");
    expect(viewForPosition(0, 0)).toBe("real");
  });

  it("returns all for partial splits", () => {
    expect(viewForPosition(33, 67)).toBe("all");
    expect(viewForPosition(99, 100)).toBe("all");
    expect(viewForPosition(50, 50)).toBe("all");
  });
});

describe("knobPositions", () => {
  it("centres knobs on 33% and 67% when there is room", () => {
    const desktop = knobPositions(33, 67, 992, 78);
    expect(desktop.xA).toBeCloseTo(992 * 0.33, 5);
    expect(desktop.xB).toBeCloseTo(992 * 0.67, 5);

    const mobile = knobPositions(33, 67, 330, 52);
    expect(mobile.xA).toBeCloseTo(330 * 0.33, 5);
    expect(mobile.xB).toBeCloseTo(330 * 0.67, 5);
  });

  it("keeps knobs from overlapping when dividers meet", () => {
    for (const width of [330, 992]) {
      for (const knob of [52, 78]) {
        for (const [a, b] of [
          [0, 0],
          [100, 100],
          [50, 50],
          [0, 100],
          [99, 100],
        ] as const) {
          const placed = knobPositions(a, b, width, knob);
          expect(placed.y - placed.x).toBeGreaterThanOrEqual(knob + 2 - 1e-9);
          expect(placed.x).toBeGreaterThanOrEqual(-14 - 1e-9);
          expect(placed.y + knob).toBeLessThanOrEqual(width + 14 + 1e-9);
        }
      }
    }
  });

  it("keeps shifted knobs inside the rail overhang", () => {
    const left = knobPositions(0, 0, 500, 78);
    expect(left.x).toBe(-14);
    expect(left.y - left.x).toBeGreaterThanOrEqual(80);

    const right = knobPositions(100, 100, 500, 78);
    expect(right.y).toBe(500 + 14 - 78);
    expect(right.y - right.x).toBeGreaterThanOrEqual(80);
  });
});
