export type StageView = "all" | "draw" | "wire" | "real";

export const VIEW_POSITIONS: Record<StageView, { a: number; b: number }> = {
  all: { a: 33, b: 67 },
  draw: { a: 100, b: 100 },
  wire: { a: 0, b: 100 },
  real: { a: 0, b: 0 },
};

export const KNOB_OVERHANG = 14;
export const KNOB_GAP = 2;

function clampValue(value: number): number {
  return Math.max(0, Math.min(100, value));
}

/** Clamp both edges to 0–100 and keep a <= b. */
export function clampPosition(a: number, b: number): { a: number; b: number } {
  const clampedA = clampValue(a);
  const clampedB = clampValue(b);
  return { a: clampedA, b: Math.max(clampedA, clampedB) };
}

/** Snap positions under 5 to 0 and over 95 to 100. */
export function snapValue(value: number): number {
  return value < 5 ? 0 : value > 95 ? 100 : value;
}

export function snapPosition(a: number, b: number): { a: number; b: number } {
  const clamped = clampPosition(a, b);
  return clampPosition(snapValue(clamped.a), snapValue(clamped.b));
}

/** Which full-layer view a pair of divider edges represents. */
export function viewForPosition(a: number, b: number): StageView {
  const clamped = clampPosition(a, b);
  if (clamped.a === 100) return "draw";
  if (clamped.a === 0 && clamped.b === 100) return "wire";
  if (clamped.b === 0) return "real";
  return "all";
}

export interface KnobPositions {
  x: number;
  y: number;
  xA: number;
  xB: number;
}

/**
 * Place both knobs on a rail, centred on their divider percentages when there
 * is room, keeping them at least `knobWidth + 2` apart and within the rail's
 * overhang on both sides.
 */
export function knobPositions(
  a: number,
  b: number,
  railWidth: number,
  knobWidth: number,
  overhang = KNOB_OVERHANG,
): KnobPositions {
  const position = clampPosition(a, b);
  const width = Math.max(0, railWidth);
  const knob = Math.max(0, knobWidth);
  let x = (position.a / 100) * width - knob / 2;
  let y = (position.b / 100) * width - knob / 2;

  if (y - x < knob + KNOB_GAP) {
    const middle = (x + y) / 2;
    x = middle - knob / 2 - 1;
    y = middle + knob / 2 + 1;
  }
  if (x < -overhang) {
    x = -overhang;
    y = Math.max(y, x + knob + KNOB_GAP);
  }
  const maxY = width + overhang - knob;
  if (y > maxY) {
    y = maxY;
    x = Math.min(x, y - knob - KNOB_GAP);
  }

  return { x, y, xA: x + knob / 2, xB: y + knob / 2 };
}
