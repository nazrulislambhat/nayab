"use client";

import { motion, useReducedMotion } from "motion/react";
import { processSteps } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

/** The four steps as ruled rows: title, description, step number. */
export function Process() {
  const reduce = useReducedMotion();
  return (
    <section id="process" aria-labelledby="process-title" className="gutter scroll-mt-[var(--header-h)] pb-[clamp(96px,10vw,180px)]">
      <h2 id="process-title" className="title mb-6">
        How we work
      </h2>
      <ol className="border-b border-line">
        {processSteps.map((s, i) => (
          <motion.li
            key={s.title}
            className="grid gap-2 border-t border-line py-4 md:grid-cols-12 md:items-baseline md:gap-2"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: i * 0.06, ease }}
          >
            <h3 className="text-[18px] tracking-[-0.02em] md:col-span-6">{s.title}</h3>
            <p className="text-[14px] leading-[1.5] text-muted md:col-span-4">{s.body}</p>
            <span className="text-[12px] font-medium md:col-span-2 md:text-right" aria-label={`Step ${i + 1}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
