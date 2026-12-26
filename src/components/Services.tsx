"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { services, type Service } from "@/lib/content";
import { TextReveal } from "./TextReveal";

const ease = [0.16, 1, 0.3, 1] as const;

function Card({ service: s, index }: { service: Service; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  // The photo drifts inside its frame as the card passes through the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.li
      ref={ref}
      className="group tex-navy flex flex-col transition-transform duration-700 ease-[var(--ease-out)] hover:-translate-y-1.5"
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 1, delay: index * 0.12, ease } },
      }}
    >
      <motion.div
        className="relative aspect-[4/3.4] overflow-hidden"
        variants={{
          hidden: { clipPath: "inset(0% 0% 100% 0%)" },
          show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, delay: 0.1 + index * 0.12, ease } },
        }}
      >
        <motion.div className="absolute inset-[-10%_0]" style={reduce ? undefined : { y }}>
          <Image
            src={s.image}
            alt={s.alt}
            fill
            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
          />
        </motion.div>
      </motion.div>
      <div className="flex flex-1 flex-col p-[clamp(24px,2.4vw,34px)]">
        <h3 className="text-[clamp(26px,2.2vw,32px)] text-gold">{s.title}</h3>
        <p className="mt-3 text-[15px] font-light leading-[1.6] text-ivory/85">{s.body}</p>
        <span aria-hidden="true" className="relative mt-6 block h-px bg-gold/30">
          <span className="absolute inset-y-0 left-0 w-1/3 bg-gold transition-[width] duration-700 ease-[var(--ease-out)] group-hover:w-full" />
        </span>
        <ul className="mt-5 flex flex-col gap-2.5">
          {s.points.map((p) => (
            <li key={p} className="flex items-center gap-3 text-[14px] text-ivory/90">
              <span aria-hidden="true" className="size-[5px] shrink-0 bg-gold transition-transform duration-500 group-hover:rotate-45" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}

/** Three service cards: photo, title and what each service covers. */
export function Services() {
  const reduce = useReducedMotion();
  return (
    <section id="services" aria-labelledby="services-title" className="tex-paper scroll-mt-[var(--header-h)]">
      <div className="gutter pb-[clamp(80px,8vw,130px)]">
        <motion.div
          aria-hidden="true"
          className="h-px origin-left bg-gold/50"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
        />
        <TextReveal id="services-title" text="Our services" className="title mb-10 mt-14" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Card key={s.id} service={s} index={i} />
          ))}
        </ul>
        <p className="small mt-4 text-muted">Service photos are samples.</p>
      </div>
    </section>
  );
}
