"use client";

import { useReducedMotion } from "motion/react";
import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

/**
 * Section-to-section transitions. One scroll handler measures every section and writes three CSS variables:
 *   --in   0→1 as the section's top rises from the bottom of the screen to 35% from the top
 *   --out  0→1 as the next section's top rises from the bottom of the screen to the top (it covers this one)
 *   --stick  sticky offset so a tall section sticks by its bottom edge (Stacked sheets)
 * The effect itself is pure CSS, chosen by data-fx on <html> (see globals.css).
 */

export const EFFECTS = [
  { id: "none", label: "None" },
  { id: "stack", label: "Stacked sheets" },
  { id: "chamfer", label: "Chamfer cut" },
  { id: "aperture", label: "Aperture" },
  { id: "dividers", label: "Drawing dividers" },
  { id: "depth", label: "Recede and rise" },
] as const;
export type EffectId = (typeof EFFECTS)[number]["id"];

const FxContext = createContext<{ fx: EffectId; setFx: (f: EffectId) => void }>({ fx: "stack", setFx: () => {} });
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// The chosen effect lives in a tiny store seeded from ?fx= (preview only).
const DEFAULT: EffectId = "stack";
let current: EffectId | null = null;
const listeners = new Set<() => void>();
function getSnapshot(): EffectId {
  if (current === null) {
    const q = new URLSearchParams(window.location.search).get("fx");
    current = q && EFFECTS.some((e) => e.id === q) ? (q as EffectId) : DEFAULT;
  }
  return current;
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function setFx(f: EffectId) {
  current = f;
  listeners.forEach((l) => l());
}

export function SectionFxProvider({ children }: { children: ReactNode }) {
  const fx = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT);
  const reduce = useReducedMotion();

  useEffect(() => {
    const active = reduce ? "none" : fx;
    document.documentElement.dataset.fx = active;
    const url = new URL(window.location.href);
    url.searchParams.set("fx", fx);
    window.history.replaceState(null, "", url);
    if (active === "none") return;

    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-fx-sec]"));
      secs.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const next = secs[i + 1];
        const nextTop = next ? next.getBoundingClientRect().top : vh;
        el.style.setProperty("--in", clamp((vh - r.top) / (vh * 0.65)).toFixed(4));
        el.style.setProperty("--out", clamp(1 - nextTop / vh).toFixed(4));
        el.style.setProperty("--stick", `${Math.min(0, vh - el.offsetHeight)}px`);
        // The gold edge for the chamfer cut is drawn in pixels.
        const edge = el.querySelector<SVGPathElement>("[data-fx-edge]");
        if (edge) {
          const k = (1 - clamp((vh - r.top) / (vh * 0.65))) * 0.14 * vh;
          const c = (1 - clamp((vh - r.top) / (vh * 0.65))) * 160;
          edge.setAttribute("d", `M0 ${k}L${r.width - c} 0L${r.width} ${c}`);
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [fx, reduce]);

  return <FxContext.Provider value={{ fx, setFx }}>{children}</FxContext.Provider>;
}

/** Wraps one page section. `sheet` is the drawing-sheet label shown by the Drawing dividers effect. */
export function FxSection({ children, index, sheet }: { children: ReactNode; index: number; sheet?: string }) {
  return (
    <div data-fx-sec className="fx-sec relative" style={{ zIndex: index + 1 }}>
      {sheet && (
        <div aria-hidden="true" className="fx-divider gutter tex-paper">
          <span className="fx-divider-line" />
          <span className="fx-divider-label">{sheet}</span>
        </div>
      )}
      <div className="fx-inner relative">
        {children}
        <span aria-hidden="true" className="fx-shade" />
      </div>
      <svg aria-hidden="true" className="fx-edge" width="100%" height="200" fill="none">
        <path data-fx-edge stroke="var(--gold)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/** Floating switcher for comparing effects on the preview. Remove before shipping. */
export function FxSwitcher() {
  const { fx, setFx } = useContext(FxContext);
  return (
    <div className="tex-navy fixed bottom-5 left-5 z-[60] flex max-w-[calc(100vw-40px)] flex-col gap-2 p-3 shadow-[inset_0_0_0_1px_rgb(202_159_86/0.45)]">
      <span className="eyebrow text-[10px] text-gold">Section transition (preview)</span>
      <div role="group" aria-label="Section transition" className="flex flex-wrap gap-1.5">
        {EFFECTS.map((e) => (
          <button
            key={e.id}
            type="button"
            aria-pressed={fx === e.id}
            onClick={() => setFx(e.id)}
            className={`min-h-9 px-3 text-[12px] transition-colors ${fx === e.id ? "bg-gold text-navy" : "text-ivory/80 shadow-[inset_0_0_0_1px_rgb(241_234_223/0.25)] hover:text-ivory"}`}
          >
            {e.label}
          </button>
        ))}
      </div>
    </div>
  );
}
