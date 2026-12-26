"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { FLOOR_PLAN } from "@/lib/drawings";
import { DimLine } from "./DimLine";
import { Drawing } from "./Drawing";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const lines = ["We’re a design and build", "studio for homes and", "workspaces"];

/**
 * Blueprint hero: the photo sits on the drafting sheet with cut corners and dimension lines, and the
 * headline panel overlaps its lower edge. The photo zooms in after the intro and drifts as the page scrolls.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section ref={ref} id="top" className="tex-navy relative overflow-hidden pb-[clamp(64px,7vw,110px)] pt-[calc(var(--header-h)+clamp(40px,4.5vw,64px))]">
      <div className="gutter relative">
        <div className="relative">
          <DimLine label="14 400" className="-top-7 left-0 right-0 hidden md:block" />
          <DimLine label="6 200" vertical className="-right-9 bottom-0 top-0 hidden lg:block" />

          <div className="cut relative h-[clamp(380px,62vh,640px)] overflow-hidden" style={{ "--cut": "clamp(24px,3vw,44px)" } as CSSProperties}>
            <motion.div className="absolute inset-[-8%_0]" style={reduce ? undefined : { y }}>
              <Image
                src="/images/hero-living.jpg"
                alt="Double-height living room with tall windows, a staircase and a sculptural chandelier"
                fill
                priority
                sizes="(min-width: 768px) 86vw, 100vw"
                className="anim-hero-in object-cover object-[50%_55%]"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          className="tex-navy cut relative z-10 -mt-24 w-full p-[clamp(28px,3.2vw,48px)] shadow-[inset_0_0_0_1px_rgb(202_159_86/0.35)] md:-mt-48 md:ml-[3.4vw] md:w-[min(700px,62%)]"
          style={{ ...({ "--cut": "28px" } as CSSProperties), ...(reduce ? {} : { y: panelY }) }}
        >
          <p className="eyebrow anim-rise-blur mb-5 text-gold" style={delay(0.15)}>
            Interiors · Design · Construction
          </p>
          <h1 className="text-[clamp(34px,3.4vw,48px)] font-light leading-[1.12]">
            {lines.map((line, i) => (
              <span key={line} className="anim-rise-blur block" style={delay(0.3 + i * 0.1)}>
                {line}
              </span>
            ))}
          </h1>
          <div className="anim-rise-blur mt-8 flex flex-wrap items-center gap-x-7 gap-y-4" style={delay(0.65)}>
            <a href="#contact" className="btn btn-gold">
              Start a project <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <p className="text-[15px] font-light text-ivory/80">One studio, from first sketch to final key.</p>
          </div>
        </motion.div>

        <Drawing drawing={FLOOR_PLAN} className="pointer-events-none absolute bottom-[-64px] right-[max(20px,7.2vw)] hidden w-[min(360px,26vw)] text-ivory/25 lg:block" />
      </div>
    </section>
  );
}
