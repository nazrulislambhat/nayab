"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const letters = "NAYAB".split("");

const letter: Variants = {
  hidden: { y: "100%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 1.1, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] } }),
};

/** Oversized name at the foot of the page; the letters rise one by one as it scrolls into view. */
export function FooterWordmark() {
  const reduce = useReducedMotion();
  return (
    <motion.p
      aria-hidden="true"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="mt-10 flex select-none justify-between px-[1vw] text-[29vw] font-extrabold uppercase leading-[0.74] tracking-[-0.06em]"
    >
      {letters.map((l, i) => (
        <span key={i} className="inline-block overflow-hidden pt-[0.04em]">
          <motion.span className="inline-block" variants={letter} custom={i}>
            {l}
          </motion.span>
        </span>
      ))}
    </motion.p>
  );
}
