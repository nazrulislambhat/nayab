"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} id="top" className="relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden bg-charcoal text-white">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y }}>
        <Image
          src="/images/hero-living.jpg"
          alt="Double-height living room with tall windows, a staircase and a sculptural chandelier"
          fill
          priority
          sizes="100vw"
          className="anim-hero-in object-cover"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55" />

      <div className="gutter relative mt-auto grid gap-y-10 pb-[max(32px,5vh)] md:grid-cols-12">
        <div className="small grid grid-cols-2 gap-6 md:col-span-12 md:grid-cols-12 md:gap-2">
          <p className="anim-rise-blur md:col-span-2" style={delay(0.1)}>
            Interiors + Design + Construction
          </p>
          <p className="anim-rise-blur md:col-span-2" style={delay(0.2)}>
            One studio, from first sketch to final key
          </p>
          <a
            href="#services"
            className="anim-rise-blur hidden self-end border-b border-white/60 pb-2 md:col-span-3 md:col-start-10 md:block"
            style={delay(0.3)}
          >
            Scroll to explore
          </a>
        </div>

        <h1 className="display max-sm:text-[36px] md:col-span-12">
          {["We’re an interior", "design and build", "studio for homes", "and workplaces"].map((line, i) => (
            <span key={line} className="anim-rise-blur block" style={delay(0.35 + i * 0.1)}>
              {line}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
