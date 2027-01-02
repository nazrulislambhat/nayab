"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { mountNHouse, N_HOUSE_VIEWBOX, type NHouseMode } from "@/lib/n-house-animation";
import { TAGLINE } from "./Brand";

const LEGEND = ["The tower", "The staircase", "The living room"];

/**
 * The N house: a building shaped like the logo's N, drawn (design), built (construction) and furnished
 * (interiors) when it scrolls into view. Wide screens show labelled callouts and scenery; phones show the house
 * with a three-row legend. Plays once, pauses off-screen and resumes where it stopped; with reduced motion the
 * finished, lit house is shown straight away. The drawing is decorative; the legend is readable text.
 */
export function FooterBuild({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [mode, setMode] = useState<NHouseMode>("wide");
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const anim = useRef<ReturnType<typeof mountNHouse> | null>(null);
  const played = useRef(0);

  // Wide layout from 768px; the compact layout suits phones.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setMode(mq.matches ? "wide" : "compact");
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const rows = rowRefs.current.filter((r): r is HTMLLIElement => r !== null);
    anim.current = mountNHouse(ref.current, uid, mode, rows);
    anim.current.renderAt(played.current);
  }, [uid, mode]);

  useEffect(() => {
    const a = anim.current;
    if (!a) return;
    if (reduce) {
      played.current = a.duration;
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
  }, [inView, reduce, mode]);

  return (
    <div className={className}>
      <svg
        ref={ref}
        aria-hidden="true"
        focusable="false"
        viewBox={N_HOUSE_VIEWBOX[mode]}
        className={mode === "wide" ? "block h-auto w-full" : "mx-auto block h-auto w-full max-w-[420px]"}
        fill="none"
      />
      <ul className="gutter mt-6 pb-28 md:hidden" aria-label="The N house">
        {TAGLINE.map((t, i) => (
          <li
            key={t}
            ref={(el) => {
              rowRefs.current[i] = el;
            }}
            className="group flex items-baseline justify-between border-b border-gold/50 py-3 text-[14px] text-ivory/85"
          >
            <span className="font-display text-[12px] font-medium uppercase tracking-[0.32em] text-gold group-data-[active=true]:text-[#F0D08A]">
              {t}
            </span>
            <span>{LEGEND[i]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
