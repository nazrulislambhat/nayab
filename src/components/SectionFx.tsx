"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, type ReactNode } from "react";

/**
 * "Recede and rise" section transitions. One scroll handler measures every section and writes two variables:
 *   --in   0→1 as the section's top rises from the bottom of the screen to 35% from the top
 *   --out  0→1 as the next section's top rises from the bottom of the screen to the top
 * The section you leave drifts back and fades a little; the next one rises to meet you (CSS in globals.css).
 * Turned off for reduced motion.
 */

const clamp = (v: number) => Math.max(0, Math.min(1, v));

export function SectionFxProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      delete document.documentElement.dataset.fx;
      return;
    }
    document.documentElement.dataset.fx = "depth";
    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-fx-sec]"));
      secs.forEach((el, i) => {
        const top = el.getBoundingClientRect().top;
        const next = secs[i + 1];
        const nextTop = next ? next.getBoundingClientRect().top : vh;
        el.style.setProperty("--in", clamp((vh - top) / (vh * 0.65)).toFixed(4));
        el.style.setProperty("--out", clamp(1 - nextTop / vh).toFixed(4));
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
      delete document.documentElement.dataset.fx;
    };
  }, [reduce]);

  return <>{children}</>;
}

/** Wraps one page section so it takes part in the transitions. */
export function FxSection({ children, index }: { children: ReactNode; index: number }) {
  return (
    <div data-fx-sec className="fx-sec relative" style={{ zIndex: index + 1 }}>
      <div className="fx-inner relative">{children}</div>
    </div>
  );
}
