"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, useState } from "react";
import { projects, projectsStatement, type Project } from "@/lib/content";
import { Lightbox } from "./Lightbox";
import { SectionBar } from "./SectionBar";
import { WordsReveal } from "./WordsReveal";

/**
 * Scattered layout. Desktop: a 12-column grid with each card placed by hand.
 * Mobile: one column, with cards of different widths stepping left and right.
 */
const layout = [
  { desk: "lg:col-start-1 lg:col-span-6", mob: "w-[68%]", ratio: "aspect-square" },
  { desk: "lg:col-start-7 lg:col-span-3", mob: "ml-auto w-[54%]", ratio: "aspect-[3/4]" },
  { desk: "lg:col-start-10 lg:col-span-3", mob: "w-[54%]", ratio: "aspect-[3/4]" },
  { desk: "lg:col-start-4 lg:col-span-3", mob: "ml-auto w-[52%]", ratio: "aspect-[3/4]" },
  { desk: "lg:col-start-7 lg:col-span-6", mob: "ml-[12%] w-[64%]", ratio: "aspect-square" },
  { desk: "lg:col-start-1 lg:col-span-7", mob: "w-[72%]", ratio: "aspect-[16/9]" },
  { desk: "lg:col-start-10 lg:col-span-3 lg:mt-[12vw]", mob: "ml-auto w-[56%]", ratio: "aspect-[3/4]" },
  { desk: "lg:col-start-4 lg:col-span-4", mob: "ml-[8%] w-[60%]", ratio: "aspect-[4/5]" },
];

const ease = [0.22, 1, 0.36, 1] as const;
const mask: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease } },
};
const zoom: Variants = {
  hidden: { scale: 1.25 },
  show: { scale: 1, transition: { duration: 1.6, ease } },
};

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const slot = layout[index % layout.length];

  // The in-view trigger sits on the list item; the masked image inside it would never count as visible.
  return (
    <motion.li
      className={`${slot.mob} ${slot.desk} lg:ml-0 lg:w-auto`}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open project: ${project.title}`}
        className="group flex w-full flex-col gap-2.5 text-left"
      >
        <motion.span
          variants={mask}
          className={`relative block w-full overflow-hidden rounded-media bg-line ${slot.ratio}`}
        >
          <motion.span variants={zoom} className="absolute inset-0 block">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 70vw"
              style={{ objectPosition: project.focus ?? "50% 50%" }}
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
            />
          </motion.span>
        </motion.span>
        <span className="flex flex-col gap-1.5 pt-1">
          <span className="caption">{project.category}</span>
          <span className="text-[14px] uppercase leading-tight lg:text-[15px]">{project.title}</span>
        </span>
      </button>
    </motion.li>
  );
}

export function Projects() {
  const [active, setActive] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ["start end", "end start"] });
  const lineA = useTransform(scrollYProgress, [0, 1], ["10%", "-45%"]);
  const lineB = useTransform(scrollYProgress, [0, 1], ["-45%", "10%"]);

  const ghost =
    "whitespace-nowrap text-[clamp(120px,17vw,340px)] font-bold italic uppercase leading-none tracking-[-0.04em] text-ghost text-outline";

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-[var(--header-h)] pb-[clamp(96px,12vw,200px)]">
      <SectionBar active="work" />
      <h2 id="work-title" className="sr-only">
        Selected projects
      </h2>

      <div className="gutter pb-16 pt-[clamp(64px,10vw,180px)] lg:pb-14">
        <WordsReveal segments={projectsStatement} className="statement max-w-[22ch]" />
      </div>

      <div ref={gridRef} className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-around">
          <motion.p className={ghost} style={reduce ? undefined : { x: lineA }}>
            Selected projects — Selected projects —
          </motion.p>
          <motion.p className={ghost} style={reduce ? undefined : { x: lineB }}>
            Selected projects — Selected projects —
          </motion.p>
        </div>

        <ul className="gutter relative flex flex-col gap-14 lg:grid lg:grid-cols-12 lg:gap-x-3 lg:gap-y-16">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setActive(i)} />
          ))}
        </ul>
      </div>

      <div className="mt-20 flex justify-center">
        <a href="#contact" className="pill">
          Discuss your project <span aria-hidden="true">→</span>
        </a>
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
