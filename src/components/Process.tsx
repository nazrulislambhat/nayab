"use client";

import { motion, useReducedMotion } from "motion/react";
import { processSteps } from "@/lib/content";
import { DimLine } from "./DimLine";
import { TextReveal } from "./TextReveal";

const ease = [0.16, 1, 0.3, 1] as const;

/** The five steps on the stone band: each column's rule draws in, then its number and text rise. */
export function Process() {
  const reduce = useReducedMotion();
  return (
    <section id="process" aria-labelledby="process-title" className="tex-stone relative scroll-mt-[var(--header-h)] overflow-hidden">
      <div className="gutter relative pb-[clamp(120px,10vw,160px)] pt-[clamp(90px,9vw,130px)]">
        <TextReveal id="process-title" text="How we work" className="display mb-14" />
        <ol className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative pt-6"
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-navy/40"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.1, delay: i * 0.1, ease } } }}
              />
              <motion.div variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.2 + i * 0.1, ease } } }}>
                <span className="font-display text-[36px] font-light" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-sans text-[15px] font-medium">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-2 text-[14px] font-light leading-[1.6] text-navy/80">{s.body}</p>
              </motion.div>
            </motion.li>
          ))}
        </ol>
        <DimLine label="14 400 · 5 STAGES" tone="text-navy/45" className="bottom-14 left-[max(20px,7.2vw)] right-[max(20px,7.2vw)] hidden md:block" />
      </div>
    </section>
  );
}
