"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

type DrawingProps = {
  drawing: { viewBox: string; markup: string };
  className?: string;
  /** How much of the drawing must be visible before it starts drawing. */
  amount?: number;
};

/** An architectural line drawing whose lines draw themselves in when it scrolls into view. Decorative only. */
export function Drawing({ drawing, className = "", amount = 0.3 }: DrawingProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount });
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      focusable="false"
      viewBox={drawing.viewBox}
      className={`drawing ${inView ? "is-drawn" : ""} ${className}`}
      fill="none"
      dangerouslySetInnerHTML={{ __html: drawing.markup }}
    />
  );
}
