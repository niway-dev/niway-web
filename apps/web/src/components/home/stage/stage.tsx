import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useTranslations } from "@niway-web/i18n";

import { ProductLayer } from "./product-layer";
import { SketchLayer } from "./sketch-layer";
import {
  clampPosition,
  knobPositions,
  snapPosition,
  VIEW_POSITIONS,
  viewForPosition,
  type StageView,
} from "./stage-math";
import { WireframeLayer } from "./wireframe-layer";

const DRAG_THRESHOLD_PX = 6;
const INTRO_DELAY_MS = 350;
const INTRO_DURATION_MS = 1500;
const TAB_DURATION_MS = 700;
const SNAP_DURATION_MS = 220;

type Knob = "" | "a" | "b";

interface DragState {
  startX: number;
  startA: number;
  startB: number;
  which: Knob;
  width: number;
  moved: boolean;
  pointerId: number;
  viewBefore: StageView;
  interruptedTarget: { a: number; b: number } | null;
}

const TAB_STYLES = {
  draw: {
    background: "linear-gradient(180deg,#FFFFFF,#F1F1F1)",
    color: "#1E1E1E",
    boxShadow: "inset 0 1px 0 #FFFFFF, 0 0 0 1px #D2D2D2, 0 3px 9px rgba(0,0,0,.2)",
  },
  wire: {
    background: "linear-gradient(180deg,#CDF3EE,#A5E4DD)",
    color: "#06403C",
    boxShadow:
      "inset 0 1px 0 rgba(255,255,255,.95), 0 0 0 1px #84CFC7, 0 3px 9px rgba(0,60,56,.25)",
  },
  real: {
    background: "linear-gradient(180deg,#414145,#1B1B1D)",
    color: "#FFFFFF",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,.4), 0 0 0 1px #0E0E0F, 0 3px 9px rgba(0,0,0,.35)",
  },
} as const;

const CAPTION_KEYS = {
  draw: "captionDraw",
  wire: "captionWire",
  real: "captionReal",
} as const;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function setLayerWidth(element: HTMLElement | null, value: number, offset: number): void {
  if (!element) return;
  element.style.width =
    value <= 0 ? "0px" : `calc(${value}% + ${value >= 100 ? 2 * offset : offset}px)`;
  element.style.visibility = value <= 0 ? "hidden" : "visible";
}

function setLayerHidden(element: HTMLElement | null, hidden: boolean): void {
  if (!element) return;
  if (hidden) element.setAttribute("aria-hidden", "true");
  else element.removeAttribute("aria-hidden");
}

export function Stage() {
  const t = useTranslations("stage");

  const [view, setViewState] = useState<StageView>("all");
  const viewRef = useRef<StageView>("all");
  const setView = useCallback((next: StageView) => {
    viewRef.current = next;
    setViewState(next);
  }, []);

  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const knobARef = useRef<HTMLDivElement>(null);
  const knobBRef = useRef<HTMLDivElement>(null);
  const inputARef = useRef<HTMLInputElement>(null);
  const inputBRef = useRef<HTMLInputElement>(null);

  const aRef = useRef(VIEW_POSITIONS.all.a);
  const bRef = useRef(VIEW_POSITIONS.all.b);
  const centerARef = useRef(0);
  const centerBRef = useRef(0);
  const dragRef = useRef<DragState | null>(null);
  const waitRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const animationTargetRef = useRef<{ a: number; b: number } | null>(null);

  const clearIntroTimer = useCallback(() => {
    if (waitRef.current !== null) {
      window.clearTimeout(waitRef.current);
      waitRef.current = null;
    }
  }, []);

  const cancelAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    animationTargetRef.current = null;
  }, []);

  const applyPositions = useCallback((nextA: number, nextB: number) => {
    const { a, b } = clampPosition(nextA, nextB);
    aRef.current = a;
    bRef.current = b;

    setLayerWidth(paperRef.current, a, 30);
    setLayerWidth(filmRef.current, b, 20);
    setLayerHidden(paperRef.current, a <= 0);
    setLayerHidden(filmRef.current, b <= a);
    setLayerHidden(productRef.current, b >= 100);

    const rail = railRef.current;
    const knobA = knobARef.current;
    const knobB = knobBRef.current;
    if (rail && knobA && knobB) {
      const placed = knobPositions(a, b, rail.clientWidth, knobA.offsetWidth);
      knobA.style.left = `${placed.x}px`;
      knobB.style.left = `${placed.y}px`;
      centerARef.current = placed.xA;
      centerBRef.current = placed.xB;
    }

    const inputA = inputARef.current;
    const inputB = inputBRef.current;
    if (inputA) {
      inputA.value = String(a);
      inputA.setAttribute("aria-valuetext", `${Math.round(a)}%`);
    }
    if (inputB) {
      inputB.value = String(b);
      inputB.setAttribute("aria-valuetext", `${Math.round(b)}%`);
    }
  }, []);

  const glide = useCallback(
    (targetA: number, targetB: number, duration: number) => {
      cancelAnimation();
      clearIntroTimer();
      if (prefersReducedMotion()) {
        applyPositions(targetA, targetB);
        return;
      }
      const startA = aRef.current;
      const startB = bRef.current;
      const startedAt = performance.now();
      animationTargetRef.current = { a: targetA, b: targetB };
      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - startedAt) / duration));
        const eased = 1 - Math.pow(1 - progress, 4);
        applyPositions(startA + (targetA - startA) * eased, startB + (targetB - startB) * eased);
        if (progress < 1) rafRef.current = requestAnimationFrame(step);
        else {
          rafRef.current = null;
          animationTargetRef.current = null;
        }
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [applyPositions, cancelAnimation, clearIntroTimer],
  );

  useEffect(() => {
    applyPositions(VIEW_POSITIONS.all.a, VIEW_POSITIONS.all.b);
    const handleResize = () => applyPositions(aRef.current, bRef.current);
    window.addEventListener("resize", handleResize);

    if (prefersReducedMotion()) {
      return () => {
        window.removeEventListener("resize", handleResize);
        clearIntroTimer();
        cancelAnimation();
      };
    }

    applyPositions(VIEW_POSITIONS.draw.a, VIEW_POSITIONS.draw.b);
    waitRef.current = window.setTimeout(() => {
      waitRef.current = null;
      glide(VIEW_POSITIONS.all.a, VIEW_POSITIONS.all.b, INTRO_DURATION_MS);
    }, INTRO_DELAY_MS);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearIntroTimer();
      cancelAnimation();
    };
  }, [applyPositions, cancelAnimation, clearIntroTimer, glide]);

  const grab = useCallback((event: ReactPointerEvent<HTMLDivElement>, which: Knob) => {
    if (event.button !== 0 || !event.isPrimary || dragRef.current) return;
    if (event.currentTarget.setPointerCapture) {
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture can fail if the pointer already ended.
      }
    }
    const stage = stageRef.current;
    if (!stage) return;
    dragRef.current = {
      startX: event.clientX,
      startA: aRef.current,
      startB: bRef.current,
      which,
      width: Math.max(1, stage.getBoundingClientRect().width),
      moved: false,
      pointerId: event.pointerId,
      viewBefore: viewRef.current,
      interruptedTarget: null,
    };
  }, []);

  const handleDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.target instanceof Element && event.target.closest("button")) return;
      if (event.button !== 0) return;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const a = aRef.current;
      const b = bRef.current;
      const which: Knob = b - a < 3 ? "" : Math.abs(x - a) <= Math.abs(x - b) ? "a" : "b";
      grab(event, which);
    },
    [grab],
  );

  const handleRailDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.button !== 0) return;
      const rail = railRef.current;
      if (!rail) return;
      const rect = rail.getBoundingClientRect();
      if (rect.width <= 0) return;
      const x = ((event.clientX - rect.left) * rail.clientWidth) / rect.width;
      const which: Knob =
        Math.abs(x - centerARef.current) <= Math.abs(x - centerBRef.current) ? "a" : "b";
      grab(event, which);
    },
    [grab],
  );

  const handleMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;
      const dxPixels = event.clientX - drag.startX;
      if (!drag.moved) {
        if (Math.abs(dxPixels) < DRAG_THRESHOLD_PX) return;
        drag.moved = true;
        drag.interruptedTarget = rafRef.current !== null ? animationTargetRef.current : null;
        cancelAnimation();
        clearIntroTimer();
        drag.startA = aRef.current;
        drag.startB = bRef.current;
        if (!drag.which) drag.which = dxPixels < 0 ? "a" : "b";
        if (viewRef.current !== "all") setView("all");
      }
      const dx = (dxPixels / drag.width) * 100;
      if (drag.which === "a") {
        const value = Math.max(0, Math.min(100, drag.startA + dx));
        applyPositions(value, Math.max(value, drag.startB));
      } else {
        const value = Math.max(0, Math.min(100, drag.startB + dx));
        applyPositions(Math.min(value, drag.startA), value);
      }
    },
    [applyPositions, cancelAnimation, clearIntroTimer, setView],
  );

  const releaseCapture = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>, pointerId: number) => {
      const target = event.currentTarget;
      if (target.hasPointerCapture?.(pointerId)) {
        try {
          target.releasePointerCapture(pointerId);
        } catch {
          // Ignore pointers the browser already released.
        }
      }
    },
    [],
  );

  const handleUp = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;
      dragRef.current = null;
      releaseCapture(event, drag.pointerId);
      if (!drag.moved) return;

      const snapped = snapPosition(aRef.current, bRef.current);
      const nextView = viewForPosition(snapped.a, snapped.b);
      if (nextView !== "all") setView(nextView);
      if (snapped.a !== aRef.current || snapped.b !== bRef.current) {
        glide(snapped.a, snapped.b, SNAP_DURATION_MS);
      }
    },
    [glide, releaseCapture, setView],
  );

  const handleCancel = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag || event.pointerId !== drag.pointerId) return;
      dragRef.current = null;
      releaseCapture(event, drag.pointerId);
      if (!drag.moved) return;
      applyPositions(drag.startA, drag.startB);
      setView(drag.viewBefore);
      const interrupted = drag.interruptedTarget;
      if (interrupted) glide(interrupted.a, interrupted.b, SNAP_DURATION_MS);
    },
    [applyPositions, glide, releaseCapture, setView],
  );

  const handleInputA = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = Number(event.target.value);
      cancelAnimation();
      clearIntroTimer();
      applyPositions(value, Math.max(value, bRef.current));
      setView(viewForPosition(aRef.current, bRef.current));
    },
    [applyPositions, cancelAnimation, clearIntroTimer, setView],
  );

  const handleInputB = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = Number(event.target.value);
      cancelAnimation();
      clearIntroTimer();
      applyPositions(Math.min(value, aRef.current), value);
      setView(viewForPosition(aRef.current, bRef.current));
    },
    [applyPositions, cancelAnimation, clearIntroTimer, setView],
  );

  const showView = (nextView: Exclude<StageView, "all">) => {
    setView(nextView);
    const position = VIEW_POSITIONS[nextView];
    glide(position.a, position.b, TAB_DURATION_MS);
  };

  const showAll = () => {
    setView("all");
    glide(VIEW_POSITIONS.all.a, VIEW_POSITIONS.all.b, TAB_DURATION_MS);
  };

  return (
    <>
      <div
        ref={stageRef}
        id="rakoi"
        className="stage"
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleCancel}
      >
        <div
          role="group"
          aria-label={t("groupLabel")}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "-72px",
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "clamp(6px,2vw,28px)",
          }}
        >
          <button
            type="button"
            className="tab"
            aria-pressed={view === "draw"}
            onClick={() => showView("draw")}
            style={TAB_STYLES.draw}
          >
            {t("tabDraw")}
          </button>
          <button
            type="button"
            className="tab"
            aria-pressed={view === "wire"}
            onClick={() => showView("wire")}
            style={TAB_STYLES.wire}
          >
            {t("tabWire")}
          </button>
          <button
            type="button"
            className="tab"
            aria-pressed={view === "real"}
            onClick={() => showView("real")}
            style={TAB_STYLES.real}
          >
            {t("tabReal")}
          </button>
        </div>

        <div
          style={{
            position: "absolute",
            inset: "-14px",
            borderRadius: "22px",
            background: "linear-gradient(145deg,#4A4A4E 0%,#2A2A2D 22%,#1A1A1C 60%,#303033 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,.45), inset 0 -1px 0 rgba(0,0,0,.6), inset 1px 0 0 rgba(255,255,255,.18), 0 2px 0 #131314, 0 5px 0 #0E0E0F, 0 8px 0 #0A0A0B, 0 26px 34px -8px rgba(0,0,0,.42), 0 70px 90px -30px rgba(0,0,0,.5)",
          }}
        />

        <ProductLayer layerRef={productRef} />
        <WireframeLayer layerRef={filmRef} />
        <SketchLayer layerRef={paperRef} />
      </div>

      <div
        ref={railRef}
        onPointerDown={handleRailDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleCancel}
        style={{
          position: "relative",
          height: "64px",
          marginTop: "62px",
          cursor: "grab",
          touchAction: "pan-y",
          userSelect: "none",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "-14px",
            right: "-14px",
            top: "22px",
            height: "18px",
            borderRadius: "9px",
            background: "linear-gradient(180deg,#A9A9A9,#CDCDCD)",
            boxShadow:
              "inset 0 3px 5px rgba(0,0,0,.38), inset 0 -1px 0 rgba(255,255,255,.5), 0 1px 0 #fff",
          }}
        />
        <input
          className="ra"
          ref={inputARef}
          type="range"
          min="0"
          max="100"
          step="1"
          defaultValue={VIEW_POSITIONS.all.a}
          onChange={handleInputA}
          aria-label={t("sliderDraw")}
          aria-valuetext={`${VIEW_POSITIONS.all.a}%`}
          style={{
            position: "absolute",
            left: 0,
            top: "20px",
            width: "40%",
            margin: 0,
            opacity: 0,
            pointerEvents: "none",
          }}
        />
        <input
          className="rb"
          ref={inputBRef}
          type="range"
          min="0"
          max="100"
          step="1"
          defaultValue={VIEW_POSITIONS.all.b}
          onChange={handleInputB}
          aria-label={t("sliderWire")}
          aria-valuetext={`${VIEW_POSITIONS.all.b}%`}
          style={{
            position: "absolute",
            right: 0,
            top: "20px",
            width: "40%",
            margin: 0,
            opacity: 0,
            pointerEvents: "none",
          }}
        />
        <div className="ka" ref={knobARef} aria-hidden="true">
          <div />
        </div>
        <div className="kb" ref={knobBRef} aria-hidden="true">
          <div />
        </div>
      </div>

      <div style={{ marginTop: "14px", textAlign: "center" }}>
        <div
          aria-live="polite"
          className="text-balance"
          style={{
            minHeight: "60px",
            fontFamily: "Excalifont, Caveat, cursive",
            fontSize: "clamp(20px,1.8vw,24px)",
            lineHeight: 1.35,
          }}
        >
          {view === "all" ? (
            <p style={{ margin: 0 }}>
              <span style={{ display: "block", fontSize: "18px", color: "#55555A" }}>
                {t("captionAllKicker")}
              </span>
              {t("captionAll")}
            </p>
          ) : (
            <p style={{ margin: 0 }}>{t(CAPTION_KEYS[view])}</p>
          )}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "0 18px",
            marginTop: "6px",
            fontSize: "16px",
            lineHeight: 1.5,
            color: "#55555A",
          }}
        >
          <p style={{ margin: 0 }}>{t("hint")}</p>
          <button
            type="button"
            onClick={showAll}
            style={{
              height: "44px",
              padding: "0 8px",
              border: 0,
              background: "none",
              cursor: "pointer",
              fontFamily: "Excalifont, Caveat, cursive",
              fontSize: "20px",
              color: "#1E1E1E",
              textDecoration: "underline",
              textUnderlineOffset: "5px",
            }}
          >
            {t("compare")}
          </button>
        </div>
      </div>
    </>
  );
}
