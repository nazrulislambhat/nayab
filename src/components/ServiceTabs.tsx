"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { services } from "@/lib/content";
import { SectionBar } from "./SectionBar";
import { WordsReveal } from "./WordsReveal";

/**
 * The section is pinned while you scroll through it; each third of the scroll shows one service.
 * The tabs on the right also jump straight to a service.
 */
export function ServiceTabs() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const count = services.length;

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(count - 1, Math.max(0, Math.floor(p * count))));
  });

  function goTo(i: number) {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const step = (track.offsetHeight - window.innerHeight) / count;
    window.scrollTo({ top: top + step * i + 2, behavior: reduce ? "auto" : "smooth" });
  }

  const service = services[active];

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-[var(--header-h)]">
      <SectionBar active="services" />
      <h2 id="services-title" className="sr-only">
        Services
      </h2>

      <div ref={trackRef} style={{ height: `${count * 90 + 10}svh` }} className="relative">
        <div className="gutter sticky top-[calc(var(--header-h)+var(--bar-h))] flex h-[calc(100svh-var(--header-h)-var(--bar-h))] flex-col justify-center gap-10 lg:gap-14">
          <div className="min-h-[5.6em] max-w-[16ch] text-[clamp(30px,4.8vw,96px)] sm:min-h-[2.4em] lg:max-w-[20ch]">
            <AnimatePresence mode="wait">
              <motion.div
                key={service.id}
                exit={reduce ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                <WordsReveal segments={service.statement} trigger="mount" as="h3" className="statement" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-[420px] flex-col items-start gap-6">
              <p aria-live="polite" className="text-[15px] leading-[1.65] text-muted">
                {service.body}
              </p>
              <a href="#contact" className="pill">
                Start a project <span aria-hidden="true">→</span>
              </a>
            </div>

            <div role="tablist" aria-label="Services" className="flex flex-col items-end self-end">
              {services.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => goTo(i)}
                  className={`text-right text-[clamp(34px,4.6vw,92px)] font-bold uppercase leading-[0.98] tracking-[-0.04em] transition-colors duration-500 ${
                    i === active ? "text-ink" : "text-faint hover:text-muted"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
