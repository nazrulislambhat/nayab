"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { BUILD_VIEWBOX, mountBuildAnimation } from "@/lib/build-animation";

/**
 * The footer's building section in three acts when it scrolls into view: a pencil sketches it (design), a crew
 * and crane build it (construction), then the rooms are furnished and the lamps come on (interiors). Plays once;
 * with reduced motion the finished, furnished house is shown straight away. It pauses while the footer is
 * off-screen and resumes where it stopped. Decorative only.
 */
export function FooterBuild({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const inView = useInView(ref, { amount: 0.35 });
  // Time already played, so the animation can pause off-screen and resume where it stopped.
  const played = useRef(0);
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
    if (!inView || played.current >= a.duration) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      played.current = Math.min(played.current + (now - last) / 1000, a.duration);
      last = now;
      a.renderAt(played.current);
      if (played.current < a.duration) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce]);

  return <svg ref={ref} aria-hidden="true" focusable="false" viewBox={BUILD_VIEWBOX} className={className} fill="none" />;
}
