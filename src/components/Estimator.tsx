"use client";

import { useState } from "react";
import { estimatorGroups } from "@/lib/content";
import { defaultSelection, getEstimateRange, type EstimateSelection } from "@/lib/estimate";
import { Reveal } from "./Reveal";

const groupLabels: Record<keyof EstimateSelection, string> = {
  service: "Service",
  space: "Space",
  size: "Size",
  finish: "Finish",
};

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function Estimator() {
  const [selection, setSelection] = useState<EstimateSelection>(defaultSelection);
  const range = getEstimateRange(selection);
  const keys = Object.keys(estimatorGroups) as (keyof EstimateSelection)[];

  return (
    <section id="estimate" aria-labelledby="estimate-title" className="scroll-mt-[var(--header-h)] bg-ink py-[clamp(96px,10vw,180px)] text-white">
      <div className="gutter grid gap-16 lg:grid-cols-12 lg:gap-3">
        <Reveal className="flex flex-col gap-8 lg:col-span-5">
          <h2 id="estimate-title" className="label-xl">
            Estimate
          </h2>
          <p className="statement max-w-[12ch]">
            Your budget in <span className="accent !text-brass">two minutes.</span>
          </p>
          <p className="max-w-[400px] text-[15px] leading-[1.65] text-soft">
            Choose your space, size and finish to see an indicative budget range before we meet. The estimator is
            a preview: real rates are coming soon.
          </p>
        </Reveal>

        <Reveal className="flex min-w-0 flex-col gap-7 lg:col-span-6 lg:col-start-7" delay={0.1}>
          {keys.map((key) => (
            <div key={key} role="group" aria-label={groupLabels[key]} className="flex flex-col gap-3">
              <span className="text-[11px] uppercase tracking-[0.06em] text-soft">{groupLabels[key]}</span>
              <div className="flex flex-wrap gap-2">
                {estimatorGroups[key].map((option) => {
                  const on = selection[key] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelection((s) => ({ ...s, [key]: option }))}
                      className={`min-h-11 rounded-full border px-5 text-sm transition-colors duration-300 ${
                        on ? "border-white bg-white text-ink" : "border-line-dark text-white hover:border-soft"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-5 rounded-media bg-ink-2 px-7 py-6">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] uppercase tracking-[0.06em] text-soft" aria-live="polite">
                {keys.map((k) => selection[k]).join(", ")}
              </span>
              <span className="text-[clamp(26px,2.4vw,36px)] font-light tracking-[-0.03em]">
                {range ? `${inr.format(range.min)} to ${inr.format(range.max)}` : "₹ [MIN] to ₹ [MAX]"}
              </span>
            </div>
            <a href="#contact" className="pill !bg-white !text-ink hover:!bg-brass">
              Get an exact quote
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
