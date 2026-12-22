"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { processSteps } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Process() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="process" className="container-site flex scroll-mt-[88px] flex-wrap items-center gap-[72px] py-[150px]">
      <Reveal className="relative min-w-0 flex-[1_1_420px]">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/materials.jpg"
            alt="Material samples: travertine, walnut, brushed brass, linen and olive plaster"
            fill
            sizes="(min-width: 1024px) 612px, 100vw"
            className="object-cover"
          />
        </div>
        <p className="absolute -bottom-7 -left-px bg-olive px-6 py-[18px] font-display text-[22px] italic text-cream-hi">
          A palette you can hold.
        </p>
      </Reveal>

      <Reveal className="flex min-w-0 flex-[1_1_420px] flex-col gap-8" delay={0.1}>
        <h2 className="font-display text-[clamp(40px,4.5vw,64px)] font-normal">How we work</h2>
        <div className="border-b border-line">
          {processSteps.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.title} className="border-t border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`step-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start gap-7 py-[22px] text-left"
                  >
                    <span className="w-9 flex-none font-display text-[22px] text-brass-dark">{s.numeral}</span>
                    <span className="flex flex-1 justify-between gap-4 text-[19px] font-normal">
                      {s.title}
                      <span aria-hidden="true" className="text-[22px] leading-none text-brass-dark">
                        {isOpen ? "–" : "+"}
                      </span>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`step-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-[22px] pl-16 text-[15px] leading-[1.7] text-muted">{s.body}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
