"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { processSteps } from "@/lib/content";
import { Reveal } from "./Reveal";
import { WordsReveal } from "./WordsReveal";

export function Process() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="process" aria-labelledby="process-title" className="gutter scroll-mt-[var(--header-h)] border-t border-line py-[clamp(96px,10vw,180px)]">
      <h2 id="process-title" className="label-xl mb-[clamp(48px,6vw,96px)]">
        Process
      </h2>

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-3">
        <div className="flex flex-col gap-12 lg:col-span-6">
          <WordsReveal
            segments={[
              { text: "From the first visit to the keys, in four " },
              { text: "unhurried", accent: true },
              { text: " steps." },
            ]}
            className="statement max-w-[14ch]"
          />
          <Reveal className="relative aspect-[4/3] w-full overflow-hidden rounded-media lg:w-[80%]">
            <Image
              src="/images/materials.jpg"
              alt="Material samples: marbled stone, dark tiles, a woven rug swatch and round stone discs"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <div className="border-b border-line lg:col-span-5 lg:col-start-8 lg:self-end">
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
                    className="flex min-h-11 w-full items-baseline gap-6 py-6 text-left"
                  >
                    <span className="w-8 flex-none text-[13px] text-muted">{s.numeral}</span>
                    <span className="flex flex-1 justify-between gap-4 text-[clamp(20px,1.6vw,28px)] font-medium uppercase tracking-[-0.03em]">
                      {s.title}
                      <span aria-hidden="true" className="font-light">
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
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-14 text-[15px] leading-[1.65] text-muted">{s.body}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
