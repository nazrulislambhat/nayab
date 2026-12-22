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
    <section id="estimate" className="scroll-mt-[88px] bg-olive py-[120px] text-ivory">
      <div className="container-site flex flex-wrap justify-between gap-16">
        <Reveal className="flex max-w-[540px] flex-[1_1_380px] flex-col gap-5">
          <p className="eyebrow text-champagne">Estimator · coming soon</p>
          <h2 className="font-display text-[clamp(36px,4vw,58px)] font-normal leading-[1.08]">
            Estimate your project in <span className="italic text-champagne">two minutes.</span>
          </h2>
          <p className="text-base leading-[1.7] text-olive-text">
            Choose your space, size and finish to see an indicative budget range before we meet. Try the
            preview.
          </p>
        </Reveal>

        <Reveal className="flex min-w-0 flex-[1_1_480px] flex-col gap-[26px]" delay={0.1}>
          {keys.map((key) => (
            <div key={key} role="group" aria-label={groupLabels[key]} className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#cfc7b4]">{groupLabels[key]}</span>
              <div className="grid grid-cols-3 gap-2.5">
                {estimatorGroups[key].map((option) => {
                  const on = selection[key] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelection((s) => ({ ...s, [key]: option }))}
                      className={`min-h-12 border px-2.5 py-3.5 text-sm transition-colors duration-300 ${
                        on ? "border-brass bg-brass text-ink" : "border-pill-line text-[#e7e1d3] hover:border-brass"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-5 bg-ivory px-7 py-6 text-ink">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs uppercase tracking-[0.18em] text-muted" aria-live="polite">
                {keys.map((k) => selection[k]).join(" · ")}
              </span>
              <span className="font-display text-[34px]">
                {range ? `${inr.format(range.min)} — ${inr.format(range.max)}` : "₹ [MIN] — ₹ [MAX]"}
              </span>
            </div>
            <a href="#contact" className="link-underline text-xs text-ink">
              Get exact quote
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
