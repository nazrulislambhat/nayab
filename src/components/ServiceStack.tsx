"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { services } from "@/lib/content";

const tones = [
  { panel: "bg-rust text-white", line: "border-white/45" },
  { panel: "bg-mist text-ink", line: "border-ink/30" },
  { panel: "bg-sage text-white", line: "border-white/45" },
];

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * One colour panel per service, stacked one after another. Points and pictures reveal as each panel arrives.
 */
export function ServiceStack() {
  const reduce = useReducedMotion();
  const total = services.length;

  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-0">
      <h2 id="services-title" className="sr-only">
        Services
      </h2>
      <ul>
        {services.map((s, i) => {
          const tone = tones[i % tones.length];
          return (
            // The in-view trigger sits on the row: a masked child never counts as visible on its own.
            <motion.li
              key={s.id}
              className="grid min-h-[min(64svh,620px)] bg-page lg:grid-cols-[10vw_1fr_18vw]"
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div aria-hidden="true" className="hidden lg:block" />

              <div
                className={`${tone.panel} relative flex flex-col justify-between overflow-hidden gap-16 px-6 pb-6 pt-6`}
              >
                <div className="flex flex-col gap-10">
                  <h3 className="text-[clamp(44px,3.6vw,68px)] leading-none tracking-[-0.035em]">{s.title}</h3>
                  <ul className="grid max-w-[420px] grid-cols-2 gap-x-3 gap-y-1">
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
                  <div className="small flex flex-col gap-3">
                    <p>
                      {s.tagline[0]}
                      <br />
                      {s.tagline[1]}
                    </p>
                    <p aria-label={`Service ${i + 1} of ${total}`}>
                      {i + 1} / {total}
                    </p>
                  </div>
                  <motion.div
                    className="relative h-[72px] w-[104px] shrink-0 overflow-hidden lg:h-[86px] lg:w-[124px]"
                    variants={{
                      hidden: { clipPath: "inset(0% 0% 100% 0%)" },
                      show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1, delay: 0.3, ease } },
                    }}
                  >
                    <Image src={s.thumb} alt="" fill sizes="124px" className="object-cover" />
                  </motion.div>
                </div>
              </div>

              <motion.div
                className="relative hidden overflow-hidden lg:block"
                variants={{
                  hidden: { clipPath: "inset(0% 0% 0% 100%)" },
                  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease } },
                }}
              >
                <Image src={s.image} alt={`${s.title} project`} fill sizes="18vw" className="object-cover" />
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
