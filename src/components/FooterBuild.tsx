"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { BUILD_VIEWBOX, mountBuildAnimation } from "@/lib/build-animation";

/**
 * The footer's building section in three acts when it scrolls into view: a pencil sketches it (design), a crew
 * and crane build it (construction), then the rooms are furnished and the lamps come on (interiors). Plays once;
 * with reduced motion the finished, furnished house is shown straight away. Decorative only.
 */
export function FooterBuild({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const anim = useRef<ReturnType<typeof mountBuildAnimation> | null>(null);

  useEffect(() => {
    if (ref.current) anim.current = mountBuildAnimation(ref.current, uid);
  }, [uid]);

  useEffect(() => {
    const a = anim.current;
    if (!a) return;
    if (reduce) {
      a.renderAt(a.duration);
      return;
    }
    if (!inView) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      a.renderAt(Math.min(t, a.duration));
      if (t < a.duration) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce]);

  return <svg ref={ref} aria-hidden="true" focusable="false" viewBox={BUILD_VIEWBOX} className={className} fill="none" />;
}
