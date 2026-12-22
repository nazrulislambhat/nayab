"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { projectFilters, projects, type ProjectFilter } from "@/lib/content";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";

export function Work() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [active, setActive] = useState<number | null>(null);

  const shown = projects
    .map((p, index) => ({ ...p, index }))
    .filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="work" className="container-site scroll-mt-[88px] pb-[150px]">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-7">
        <h2 className="font-display text-[clamp(40px,4.5vw,64px)] font-normal">Selected work</h2>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2.5">
          {projectFilters.map((f) => {
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={`min-h-11 border px-5 py-3 text-xs uppercase tracking-[0.16em] transition-colors duration-300 ${
                  on ? "border-ink bg-ink text-ivory" : "border-line text-muted hover:border-ink hover:text-ink"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </Reveal>

      <LayoutGroup>
        <motion.ul layout className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setActive(p.index)}
                  aria-label={`Open project: ${p.title}`}
                  className="group flex w-full flex-col gap-4 text-left"
                >
                  <span className="relative block aspect-[4/5] w-full overflow-hidden bg-[#e4dccd]">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 304px, (min-width: 640px) 50vw, 100vw"
                      style={{ objectPosition: p.focus ?? "50% 50%" }}
                      className="object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.07]"
                    />
                    <span className="absolute inset-0 flex items-end bg-[rgba(21,17,13,0.42)] p-[22px] text-xs uppercase tracking-[0.18em] text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      View project →
                    </span>
                  </span>
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl font-medium">{p.title}</span>
                    <span className="text-xs text-muted">{p.city}</span>
                  </span>
                  <span className="-mt-2 text-sm text-muted">{p.meta}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <Lightbox
        index={active}
        onClose={() => setActive(null)}
        onPrev={() => setActive((i) => (i === null ? i : (i - 1 + projects.length) % projects.length))}
        onNext={() => setActive((i) => (i === null ? i : (i + 1) % projects.length))}
      />
    </section>
  );
}
