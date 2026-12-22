"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { Segment } from "@/lib/content";

type WordsRevealProps = {
  segments: Segment[];
  className?: string;
  /** "view": plays once when scrolled into view. "mount": plays whenever the component mounts (use with a key). */
  trigger?: "view" | "mount";
  as?: "p" | "h2" | "h3";
};

const word: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 0.9, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] } }),
};

/**
 * Each word rises out of its own mask, one after another.
 * The in-view trigger sits on the unmasked wrapper: a word hidden inside its mask never counts as visible.
 * With reduced motion the text renders plainly.
 */
export function WordsReveal({ segments, className, trigger = "view", as = "p" }: WordsRevealProps) {
  const reduce = useReducedMotion();
  const Tag = as;

  if (reduce) {
    return (
      <Tag className={className}>
        {segments.map((s, i) => (
          <span key={i} className={s.accent ? "accent" : undefined}>
            {s.text}
          </span>
        ))}
      </Tag>
    );
  }

  const words = segments.flatMap((seg) =>
    seg.text
      .split(/(\s+)/)
      .filter((w) => w.length > 0)
      .map((w) => ({ word: w, accent: !!seg.accent })),
  );
  const play =
    trigger === "view"
      ? { whileInView: "show", viewport: { once: true, amount: 0.3 } }
      : { animate: "show" };

  let index = 0;
  return (
    <Tag className={className}>
      <span className="sr-only">{segments.map((s) => s.text).join("")}</span>
      <motion.span aria-hidden="true" initial="hidden" {...play}>
        {words.map((w, i) => {
          if (/^\s+$/.test(w.word)) return <span key={i}> </span>;
          return (
            <span key={i} className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span className={`inline-block ${w.accent ? "accent" : ""}`} variants={word} custom={index++}>
                {w.word}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}
