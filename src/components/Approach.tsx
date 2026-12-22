"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { processSteps } from "@/lib/content";

const statement = "We listen first, draw every detail, and build exactly what we drew.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  // From --faint to --ink (motion needs literal colours to blend).
  const color = useTransform(progress, range, ["#c4c4c4", "#111111"]);
  return <motion.span style={{ color }}>{children} </motion.span>;
}

/** Statement whose words darken from grey to black as it scrolls through the viewport. */
export function Approach() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = statement.split(" ");

  return (
    <section id="approach" aria-labelledby="approach-title" className="gutter grid scroll-mt-[var(--header-h)] gap-y-14 py-[clamp(120px,14vw,260px)] md:grid-cols-12">
      <h2 id="approach-title" className="sr-only">
        Our approach
      </h2>
      <p ref={ref} className="display md:col-span-8">
        {reduce
          ? statement
          : words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
      </p>

      <div className="flex max-w-[380px] flex-col gap-6 md:col-span-4 md:col-start-5">
        <h3 className="small text-muted">{processSteps.map((s) => s.title.split(" ")[0]).join(". ")}.</h3>
        <p className="text-[17px] leading-[1.5] text-muted">
          Every project begins with a site visit and an unhurried conversation about how you live, work and host.
          From there one team carries it through concept, drawings, budget and build, so nothing is lost between
          the design and the site.
        </p>
        <a href="#process" className="chip-link self-start">
          How we work
          <span className="chip" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </section>
  );
}
