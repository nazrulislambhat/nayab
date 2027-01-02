"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { DimLine } from "./DimLine";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const lines = ["We’re a design and", "build studio for", "homes and workspaces"];

/**
 * Hero: the photo sits on the drafting sheet in a cut-corner frame with dimension lines, and the headline is set
 * directly on the photo. The photo zooms in after the intro and drifts as the page scrolls.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section ref={ref} id="top" className="tex-navy relative overflow-hidden pb-[clamp(48px,5vw,72px)] pt-[calc(var(--header-h)+clamp(44px,4.5vw,64px))]">
      <div className="gutter relative">
        <DimLine label="14 400" className="-top-7 left-[max(20px,7.2vw)] right-[max(20px,7.2vw)] hidden md:block" />
        <div className="relative">
          <DimLine label="8 100" vertical className="-right-9 bottom-0 top-0 hidden lg:block" />
          <div
            className="cut relative h-[clamp(560px,82svh,720px)] overflow-hidden md:h-[clamp(460px,76vh,700px)]"
            style={{ "--cut": "clamp(22px,3vw,44px)" } as CSSProperties}
          >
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
            {/* Shading keeps the headline readable over the photo: from below on phones, from the lower left on wider screens. */}
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(31_41_68/0)_30%,rgb(31_41_68/0.55)_58%,rgb(31_41_68/0.95)_100%)] md:bg-[linear-gradient(90deg,rgb(18_22_36/0.78)_0%,rgb(18_22_36/0.45)_42%,rgb(18_22_36/0.05)_70%),linear-gradient(180deg,rgb(18_22_36/0)_45%,rgb(18_22_36/0.45)_100%)]" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-[clamp(28px,4.5vw,64px)] text-white md:flex-row md:items-end md:justify-between">
              <div>
                <span aria-hidden="true" className="anim-rule-x mb-7 block h-px w-[72px] bg-gold" style={delay(0.1)} />
                <p className="eyebrow anim-rise-blur mb-5 text-white/90 max-md:text-[10px] max-md:tracking-[0.2em]" style={delay(0.15)}>
                  Design · Construction · Interiors
                </p>
                <h1 className="text-[clamp(36px,4.6vw,66px)] font-light leading-[1.06]">
                  {lines.map((line, i) => (
                    <span key={line} className="anim-rise-blur inline md:block" style={delay(0.3 + i * 0.1)}>
                      {line}{" "}
                    </span>
                  ))}
                </h1>
              </div>
              <p className="anim-rise-blur text-[16px] text-white/90 md:mb-3 md:text-[17px]" style={delay(0.65)}>
                One studio, from first sketch to final key.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
