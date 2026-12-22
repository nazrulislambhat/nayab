"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { services, type Service } from "@/lib/content";

const tones = [
  { panel: "bg-rust text-white", line: "border-white/45" },
  { panel: "bg-mist text-ink", line: "border-ink/30" },
  { panel: "bg-sage text-white", line: "border-white/45" },
];

const ease = [0.16, 1, 0.3, 1] as const;

type PanelProps = {
  service: Service;
  index: number;
  total: number;
  /** Scroll progress through the whole stack, 0 to 1. */
  stack: MotionValue<number>;
};

function Panel({ service: s, index, total, stack }: PanelProps) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const tone = tones[index % tones.length];
  const isLast = index === total - 1;

  // While the next panel slides over this one, this one sinks back: it shrinks a little and darkens.
  // A pinned panel does not move, so its share of the stack's progress says how far it is covered.
  const span = Math.max(1, total - 1);
  const covered: [number, number] = [index / span, (index + 1) / span];
  const scale = useTransform(stack, covered, [1, 0.9]);
  const shade = useTransform(stack, covered, [0, 0.55]);
  // As this panel rises into view, its photo drifts up inside its frame.
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const photoY = useTransform(enter, [0, 1], ["-14%", "0%"]);

  const sink = !reduce && !isLast;

  return (
    // The in-view trigger sits on the row: a masked child never counts as visible on its own.
    <motion.li
      ref={ref}
      className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        className="flex h-full origin-top flex-col lg:grid lg:grid-cols-[1fr_38vw]"
        style={sink ? { scale } : undefined}
      >
        <div className={`${tone.panel} gutter flex flex-1 flex-col justify-between gap-12 pb-8 pt-[calc(var(--header-h)+16px)]`}>
          <div className="flex flex-col gap-10">
            <h3 className="text-[clamp(52px,6vw,116px)] leading-[0.95] tracking-[-0.045em]">{s.title}</h3>
            <ul className="grid max-w-[460px] grid-cols-2 gap-x-3 gap-y-1">
              {s.points.map((p, k) => (
                <motion.li
                  key={p}
                  className={`small border-b py-2.5 ${tone.line}`}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.15 + k * 0.06, ease } },
                  }}
                >
                  {p}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <p className="max-w-[380px] text-[15px] leading-[1.5] opacity-85">{s.body}</p>
              <p className="small" aria-label={`Service ${index + 1} of ${total}`}>
                {index + 1} / {total}
              </p>
            </div>
            <motion.div
              className="relative hidden h-[86px] w-[124px] shrink-0 overflow-hidden sm:block"
              variants={{
                hidden: { clipPath: "inset(0% 0% 100% 0%)" },
                show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1, delay: 0.3, ease } },
              }}
            >
              <Image src={s.thumb} alt="" fill sizes="124px" className="object-cover" />
            </motion.div>
          </div>
        </div>

        <div className="relative h-[32svh] shrink-0 overflow-hidden lg:h-auto">
          <motion.div className="absolute inset-[-14%_0]" style={reduce ? undefined : { y: photoY }}>
            <Image src={s.image} alt={`${s.title} project`} fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
          </motion.div>
        </div>
      </motion.div>

      {sink && (
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
      )}
    </motion.li>
  );
}

/**
 * One full-screen colour panel per service. Each panel sticks to the top and the next one slides up over it,
 * while the covered panel sinks back.
 */
export function ServiceStack() {
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollYProgress: stack } = useScroll({ target: listRef, offset: ["start start", "end end"] });

  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-0 bg-charcoal">
      <h2 id="services-title" className="sr-only">
        Services
      </h2>
      <ul ref={listRef}>
        {services.map((s, i) => (
          <Panel key={s.id} service={s} index={i} total={services.length} stack={stack} />
        ))}
      </ul>
    </section>
  );
}
