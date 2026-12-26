"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { FLOOR_PLAN } from "@/lib/drawings";
import { Drawing } from "./Drawing";
import { Reveal } from "./Reveal";

const statement = "We listen first, draw every detail, and build exactly what we drew.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  // From --faint to --navy (motion needs literal colours to blend).
  const color = useTransform(progress, range, ["#b8b0a2", "#1f2944"]);
  return <motion.span style={{ color }}>{children} </motion.span>;
}

/** Our approach: the statement's words fill in from stone to navy as it scrolls through the viewport, and the floor plan draws itself. */
export function Approach() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = statement.split(" ");

  return (
    <section id="approach" aria-labelledby="approach-title" className="tex-paper relative scroll-mt-[var(--header-h)] overflow-hidden">
      <div className="gutter grid gap-y-10 py-[clamp(100px,10vw,160px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16">
        <div className="relative">
          <h2 id="approach-title" className="eyebrow text-gold-ink">
            Our approach
          </h2>
          <Drawing drawing={FLOOR_PLAN} className="mt-14 hidden w-full max-w-[420px] text-navy/25 lg:block" />
        </div>
        <div className="max-w-[680px]">
          <p ref={ref} className="display">
            {reduce
              ? statement
              : words.map((w, i) => (
                  <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                    {w}
                  </Word>
                ))}
          </p>
          <Reveal delay={0.1}>
            <p className="mt-8 text-[17px] font-light leading-[1.75] text-navy/80">
              Every project begins with a site visit and an unhurried conversation about how you live, work and host. From
              there one team carries it through concept, drawings, budget and build, so nothing is lost between the design
              and the site.
            </p>
            <a href="#process" className="line-link mt-6">
              How we work <span className="arrow" aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
