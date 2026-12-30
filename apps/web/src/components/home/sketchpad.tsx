import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useTranslations } from "@niway-web/i18n";

const INKS = {
  black: "#1E1E1E",
  pink: "#FF2850",
  teal: "#02BFB1",
} as const;

type InkName = keyof typeof INKS;

const PENS = [
  { name: "black", labelKey: "penBlack" },
  { name: "pink", labelKey: "penPink" },
  { name: "teal", labelKey: "penTeal" },
] as const;

interface StrokePoint {
  x: number;
  y: number;
  w: number;
}

interface Stroke {
  color: string;
  points: StrokePoint[];
}

export interface SketchpadHandle {
  isEmpty(): boolean;
  toPng(): string | null;
  reset(): void;
}

function drawDot(context: CanvasRenderingContext2D, point: StrokePoint, color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.arc(point.x, point.y, Math.max(point.w / 2, 0.5), 0, Math.PI * 2);
  context.fill();
}

function drawSegment(context: CanvasRenderingContext2D, stroke: Stroke, index: number): void {
  const points = stroke.points;
  const current = points[index];
  const previous = points[index - 1];
  const before = points[index - 2] ?? previous;

  context.strokeStyle = stroke.color;
  context.lineWidth = current.w;
  context.beginPath();
  context.moveTo((before.x + previous.x) / 2, (before.y + previous.y) / 2);
  context.quadraticCurveTo(
    previous.x,
    previous.y,
    (previous.x + current.x) / 2,
    (previous.y + current.y) / 2,
  );
  context.stroke();
}

function drawStrokes(context: CanvasRenderingContext2D, strokes: Stroke[]): void {
  context.lineCap = "round";
  context.lineJoin = "round";
  for (const stroke of strokes) {
    if (stroke.points.length === 1) {
      drawDot(context, stroke.points[0], stroke.color);
      continue;
    }
    for (let index = 1; index < stroke.points.length; index += 1) {
      drawSegment(context, stroke, index);
    }
  }
}

export const Sketchpad = forwardRef<SketchpadHandle>(function Sketchpad(_props, ref) {
  const t = useTranslations("contactForm");

  const [ink, setInk] = useState<InkName>("black");
  const [cleared, setCleared] = useState(false);
  const [hasStrokes, setHasStrokes] = useState(false);
  const [noPad, setNoPad] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const oldStrokesRef = useRef<Stroke[]>([]);
  const activePointerRef = useRef<{ pointerId: number } | null>(null);
  const lastWidthRef = useRef(0);

  const repaint = useCallback(() => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width <= 0 || height <= 0) return;
    context.clearRect(0, 0, width, height);
    drawStrokes(context, strokesRef.current);
  }, []);

  const fit = useCallback(() => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (!canvas || !context) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width <= 0 || height <= 0) return;

    const ratio = Math.max(1, window.devicePixelRatio || 1);
    const lastWidth = lastWidthRef.current;
    if (lastWidth > 0 && lastWidth !== width) {
      const scale = width / lastWidth;
      const scaleStrokes = (strokes: Stroke[]) => {
        for (const stroke of strokes) {
          for (const point of stroke.points) {
            point.x *= scale;
            point.y *= scale;
          }
        }
      };
      scaleStrokes(strokesRef.current);
      scaleStrokes(oldStrokesRef.current);
    }
    lastWidthRef.current = width;

    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.lineCap = "round";
    context.lineJoin = "round";
    repaint();
  }, [repaint]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) {
      setNoPad(true);
      return;
    }
    contextRef.current = context;
    lastWidthRef.current = 0;
    fit();

    const observer = new ResizeObserver(() => fit());
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      contextRef.current = null;
      activePointerRef.current = null;
    };
  }, [fit, noPad]);

  const pointFromEvent = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>): StrokePoint | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      return {
        x: ((event.clientX - rect.left) * canvas.clientWidth) / rect.width,
        y: ((event.clientY - rect.top) * canvas.clientHeight) / rect.height,
        w: 3,
      };
    },
    [],
  );

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      const context = contextRef.current;
      if (!canvas || !context) return;
      if (!event.isPrimary || event.button !== 0 || activePointerRef.current !== null) return;
      const point = pointFromEvent(event);
      if (!point) return;

      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture can fail if the pointer already ended.
      }
      activePointerRef.current = { pointerId: event.pointerId };

      const stroke: Stroke = { color: INKS[ink], points: [point] };
      strokesRef.current.push(stroke);
      drawDot(context, point, stroke.color);
      setHasStrokes(true);
      if (cleared) setCleared(false);
    },
    [cleared, ink, pointFromEvent],
  );

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLCanvasElement>) => {
      const active = activePointerRef.current;
      if (!active || event.pointerId !== active.pointerId) return;
      const context = contextRef.current;
      if (!context) return;
      const stroke = strokesRef.current[strokesRef.current.length - 1];
      if (!stroke) return;
      const point = pointFromEvent(event);
      if (!point) return;

      const points = stroke.points;
      const last = points[points.length - 1];
      const distance = Math.hypot(point.x - last.x, point.y - last.y);
      if (distance < 2) return;
      point.w = last.w * 0.7 + Math.max(1.6, 4 - distance * 0.09) * 0.3;
      points.push(point);
      drawSegment(context, stroke, points.length - 1);
    },
    [pointFromEvent],
  );

  const handlePointerEnd = useCallback((event: ReactPointerEvent<HTMLCanvasElement>) => {
    const active = activePointerRef.current;
    if (!active || event.pointerId !== active.pointerId) return;
    activePointerRef.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore pointers the browser already released.
      }
    }
  }, []);

  const undo = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    activePointerRef.current = null;
    strokesRef.current.pop();
    if (strokesRef.current.length === 0) setHasStrokes(false);
    repaint();
  }, [repaint]);

  const clear = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    activePointerRef.current = null;
    oldStrokesRef.current = strokesRef.current;
    strokesRef.current = [];
    setCleared(true);
    setHasStrokes(false);
    repaint();
  }, [repaint]);

  const restore = useCallback(() => {
    strokesRef.current = oldStrokesRef.current;
    oldStrokesRef.current = [];
    setCleared(false);
    setHasStrokes(strokesRef.current.length > 0);
    repaint();
  }, [repaint]);

  const reset = useCallback(() => {
    strokesRef.current = [];
    oldStrokesRef.current = [];
    activePointerRef.current = null;
    setCleared(false);
    setHasStrokes(false);
    repaint();
  }, [repaint]);

  const toPng = useCallback((): string | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width <= 0 || height <= 0) return null;

    const output = document.createElement("canvas");
    output.width = Math.max(1, Math.round(width));
    output.height = Math.max(1, Math.round(height));
    const context = output.getContext("2d");
    if (!context) return null;
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, output.width, output.height);
    drawStrokes(context, strokesRef.current);
    return output.toDataURL("image/png");
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      isEmpty: () => strokesRef.current.length === 0,
      toPng,
      reset,
    }),
    [reset, toPng],
  );

  if (noPad) {
    return (
      <>
        <p className="mt-[26px] mb-2 text-[14px] leading-[1.55] font-medium">{t("sketchLabel")}</p>
        <p role="status" className="mt-2.5 bg-white text-base leading-[1.5]">
          {t("noPad")}
        </p>
      </>
    );
  }

  return (
    <>
      <p className="mt-[26px] mb-2 text-[14px] leading-[1.55] font-medium">{t("sketchLabel")}</p>
      <div className="relative min-h-[340px] flex-[1_1_340px] rounded-[4px] border-2 border-[#1E1E1E]">
        {!hasStrokes && (
          <p className="pointer-events-none absolute top-[18px] left-6 m-0 font-heading text-[21px] leading-[1.55] text-[#6E6E73]">
            {t("sketchHint")}
          </p>
        )}
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={t("sketchHint")}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
        />
      </div>
      <div className="mt-3 flex items-center gap-1">
        {PENS.map(({ name, labelKey }) => {
          const active = ink === name;
          return (
            <button
              key={name}
              type="button"
              aria-label={t(labelKey)}
              aria-pressed={active}
              onClick={() => setInk(name)}
              className="grid size-11 cursor-pointer place-items-center border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1E1E]"
            >
              <span
                aria-hidden="true"
                className={`block size-6 rounded-full ${
                  active ? "shadow-[0_0_0_3px_#fff,0_0_0_5px_#1E1E1E]" : "shadow-none"
                }`}
                style={{ backgroundColor: INKS[name] }}
              />
            </button>
          );
        })}
        <div className="ml-auto flex flex-wrap justify-end gap-1">
          <button
            type="button"
            disabled={!hasStrokes}
            onClick={undo}
            className="h-11 cursor-pointer border-0 bg-white px-2 py-0 font-heading text-[19px] leading-[1.55] text-[#1E1E1E] underline underline-offset-[5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1E1E] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t("undo")}
          </button>
          {cleared ? (
            <button
              type="button"
              onClick={restore}
              className="h-11 cursor-pointer border-0 bg-white px-2 py-0 font-heading text-[19px] leading-[1.55] text-[#1E1E1E] underline underline-offset-[5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1E1E]"
            >
              {t("restore")}
            </button>
          ) : (
            <button
              type="button"
              disabled={!hasStrokes}
              onClick={clear}
              className="h-11 cursor-pointer border-0 bg-white px-2 py-0 font-heading text-[19px] leading-[1.55] text-[#1E1E1E] underline underline-offset-[5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1E1E] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t("clear")}
            </button>
          )}
        </div>
      </div>
    </>
  );
});

Sketchpad.displayName = "Sketchpad";
