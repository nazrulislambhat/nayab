"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { FLOOR_PLAN } from "@/lib/drawings";
import { placeholderProject, projectFilters, projects, type ProjectFilter } from "@/lib/content";
import { Drawing } from "./Drawing";
import { Lightbox } from "./Lightbox";
import { TextReveal } from "./TextReveal";

const ease = [0.16, 1, 0.3, 1] as const;

type TileProps = { index: number; className?: string; ratio: string; sizes: string; order: number };

function Tile({ index, className = "", ratio, sizes, order, onOpen }: TileProps & { onOpen: (i: number) => void }) {
  const p = projects[index];
  const reduce = useReducedMotion();
  return (
    <motion.li
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: order * 0.08, ease } } }}
    >
      <button type="button" onClick={() => onOpen(index)} aria-label={`Open project: ${p.title}`} className="group flex h-full w-full flex-col gap-3 text-left">
        <motion.span
          className={`relative block w-full overflow-hidden bg-stone ${ratio}`}
          variants={{ hidden: { clipPath: "inset(0% 100% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.3, delay: order * 0.08, ease } } }}
        >
          <Image
            src={p.image}
            alt={p.alt}
            fill
            sizes={sizes}
            style={{ objectPosition: p.focus ?? "50% 50%" }}
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
          />
          <span aria-hidden="true" className="absolute inset-0 shadow-[inset_0_0_0_0_var(--gold)] transition-shadow duration-500 group-hover:shadow-[inset_0_0_0_3px_var(--gold)]" />
        </motion.span>
        <span className="flex items-baseline justify-between gap-4">
          <span className="text-[16px] leading-tight">{p.title}</span>
          <span className="text-[12px] text-muted">{p.city}</span>
        </span>
      </button>
    </motion.li>
  );
}

/** Project grid: one tall feature beside two stacked tiles, then a row of three. Tiles wipe in from the left. */
export function Work() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const open = (i: number) => setActive(i);

  return (
    <section id="work" aria-labelledby="work-title" className="tex-paper scroll-mt-[var(--header-h)]">
      <div className="gutter pb-[clamp(90px,9vw,140px)]">
        <motion.div
          aria-hidden="true"
          className="h-px origin-left bg-gold/50"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
        />
        <div className="mb-10 mt-14 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <TextReveal id="work-title" text="A selection of our work" className="title" />
          <div role="group" aria-label="Filter projects" className="flex gap-7 text-[13px]">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`relative min-h-11 transition-colors after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 ${
                  filter === f ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-y-10">
          <Tile index={0} order={0} onOpen={open} className="md:col-span-2 md:row-span-2" ratio="aspect-[4/3] md:aspect-auto md:flex-1 md:min-h-[560px]" sizes="(min-width: 768px) 58vw, 100vw" />
          <Tile index={1} order={1} onOpen={open} ratio="aspect-[4/3] md:aspect-[9/10]" sizes="(min-width: 768px) 28vw, 100vw" />
          <motion.li
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.16, ease }}
            className="flex flex-col gap-3"
          >
            <div className="tex-stone relative flex aspect-[4/3] items-center justify-center overflow-hidden md:aspect-[9/10]">
              <Drawing drawing={FLOOR_PLAN} className="absolute inset-x-8 top-1/2 w-[calc(100%-64px)] -translate-y-1/2 text-navy/20" />
              <span className="relative text-center text-[13px] text-navy/70">
                Hampi elevation
                <br />
                image goes here
              </span>
            </div>
            <span className="flex items-baseline justify-between gap-4">
              <span className="text-[16px] leading-tight">{placeholderProject.title}</span>
              <span className="text-[12px] text-muted">{placeholderProject.city}</span>
            </span>
          </motion.li>
          {[2, 3, 4].map((i, k) => (
            <Tile key={projects[i].slug} index={i} order={k} onOpen={open} ratio="aspect-[4/3]" sizes="(min-width: 768px) 28vw, 100vw" />
          ))}
        </ul>
        <p className="small mt-6 text-muted">Photos, project names and cities are samples until the studio’s own renders are added.</p>
      </div>

      <Lightbox
        index={active}
        onClose={() => setActive(null)}
        onPrev={() => setActive((i) => (i === null ? i : (i - 1 + projects.length) % projects.length))}
        onNext={() => setActive((i) => (i === null ? i : (i + 1) % projects.length))}
      />
    </section>
  );
}
