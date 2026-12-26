"use client";

import { motion, useReducedMotion } from "motion/react";

type DimLineProps = {
  label: string;
  vertical?: boolean;
  className?: string;
  /** Colour class for the line and label, e.g. "text-ivory/60". */
  tone?: string;
};

/** A drawing-style dimension line: hairline with slashed end ticks and a small label. Draws in when in view. */
export function DimLine({ label, vertical = false, className = "", tone = "text-ivory/55" }: DimLineProps) {
  const reduce = useReducedMotion();
  const tick = "absolute h-3 w-px bg-current rotate-45";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${tone} ${className}`}>
      <motion.div
        className={`relative ${vertical ? "h-full w-px" : "h-px w-full"} bg-current`}
        style={{ transformOrigin: vertical ? "top" : "left" }}
        initial={reduce ? false : vertical ? { scaleY: 0 } : { scaleX: 0 }}
        whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className={`${tick} ${vertical ? "-left-px -top-1.5" : "-left-px -top-1.5"}`} />
        <span className={`${tick} ${vertical ? "-bottom-1.5 -left-px" : "-right-px -top-1.5"}`} />
      </motion.div>
      <span
        className={`absolute whitespace-nowrap text-[10px] tracking-[0.16em] ${
          vertical ? "left-3 top-1/2 -translate-y-1/2 rotate-180 [writing-mode:vertical-rl]" : "-top-5 left-1/2 -translate-x-1/2"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
