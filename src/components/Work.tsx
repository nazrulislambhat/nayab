"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { projectFilters, projects, type ProjectFilter } from "@/lib/content";
import { Lightbox } from "./Lightbox";

/**
 * Rows on a 12-column grid. Within a row every image has the same height, so captions line up:
 * a 6-column image is 16:10 and a 3-column image (half as wide) is 4:5.
 * Mobile is a single column of 16:10 images.
 */
const slots = [
  { cls: "md:col-span-6", ratio: "aspect-[16/10]" },
  { cls: "md:col-span-3", ratio: "aspect-[16/10] md:aspect-[4/5]" },
  { cls: "md:col-span-3", ratio: "aspect-[16/10] md:aspect-[4/5]" },
  { cls: "md:col-span-3", ratio: "aspect-[16/10] md:aspect-[4/5]" },
  { cls: "md:col-span-3", ratio: "aspect-[16/10] md:aspect-[4/5]" },
  { cls: "md:col-span-6", ratio: "aspect-[16/10]" },
  { cls: "md:col-span-6", ratio: "aspect-[16/10]" },
  { cls: "md:col-span-6", ratio: "aspect-[16/10]" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Work() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const counts = Object.fromEntries(
    projectFilters.map((f) => [f, f === "All" ? projects.length : projects.filter((p) => p.category === f).length]),
  );
  const shown = projects
    .map((p, index) => ({ ...p, index }))
    .filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="work" aria-labelledby="work-title" className="gutter scroll-mt-[var(--header-h)] pb-[clamp(96px,10vw,180px)]">
      <div className="flex flex-col gap-5 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <h2 id="work-title" className="title">
            A selection of our work
          </h2>
          <a href="#contact" className="chip-link -my-2 self-start">
            Start a project
            <span className="chip" aria-hidden="true">
              →
            </span>
          </a>
        </div>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[15px]">
          <span className="text-ink">Filter</span>
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-11 transition-colors ${filter === f ? "text-ink" : "text-muted hover:text-ink"}`}
            >
              {f}
              <sup className="ml-0.5 text-[9px]">{counts[f]}</sup>
            </button>
          ))}
        </div>
      </div>

      <LayoutGroup>
        <motion.ul layout className="mt-3 grid grid-cols-1 gap-x-2 gap-y-12 md:grid-cols-12 md:gap-y-10">
          <AnimatePresence mode="popLayout">
            {shown.map((p, pos) => {
              const slot = slots[pos % slots.length];
              return (
                <motion.li
                  key={p.slug}
                  layout
                  className={slot.cls}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease }}
                >
                  <button
                    type="button"
                    onClick={() => setActive(p.index)}
                    aria-label={`Open project: ${p.title}`}
                    className="group flex w-full flex-col gap-3 text-left"
                  >
                    <span className={`relative block w-full overflow-hidden bg-line ${slot.ratio}`}>
                      <Image
                        src={p.image}
                        alt={p.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        style={{ objectPosition: p.focus ?? "50% 50%" }}
                        className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                      />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[16px] leading-tight">{p.title}</span>
                      <span className="text-[12px] text-muted">{p.city}</span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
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
