"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { site } from "@/lib/site";

const labelCls =
  "block text-[clamp(56px,7.4vw,156px)] font-medium uppercase leading-[0.8] tracking-[-0.05em] text-white/20 [-webkit-text-stroke:1px_rgba(255,255,255,0.75)] transition-colors duration-500 hover:text-white/60";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const labelScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.72]);
  const labelOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-white">
      <h1 className="sr-only">{site.name}: interiors, design and construction</h1>

      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imageY }}>
        <Image
          src="/images/hero-living.jpg"
          alt="Double-height living room with tall windows, a staircase and a sculptural chandelier"
          fill
          priority
          sizes="100vw"
          className="anim-kenburns object-cover"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />

      <div className="gutter absolute inset-x-0 bottom-0 flex flex-col gap-3 pb-[max(28px,5vh)] sm:flex-row sm:items-end sm:justify-between">
        <motion.a
          href="#services"
          className="origin-bottom-left"
          style={reduce ? undefined : { scale: labelScale, opacity: labelOpacity }}
        >
          <span className={labelCls}>Services</span>
        </motion.a>

        <a
          href="#services"
          className="absolute bottom-[max(28px,5vh)] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.08em] sm:flex"
        >
          <span>Scroll down</span>
          <span aria-hidden="true" className="relative block h-12 w-px overflow-hidden bg-white/25">
            <span className="anim-scroll-cue absolute inset-0 bg-white" />
          </span>
        </a>

        <motion.a
          href="#work"
          className="origin-bottom-right self-end"
          style={reduce ? undefined : { scale: labelScale, opacity: labelOpacity }}
        >
          <span className={labelCls}>Projects</span>
        </motion.a>
      </div>
    </section>
  );
}
