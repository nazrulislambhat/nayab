import Image from "next/image";
import { services } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Services() {
  const [core, ...rest] = services;
  return (
    <section id="services" className="scroll-mt-[88px] bg-ink py-[150px] text-ivory">
      <div className="container-site">
        <Reveal className="mb-[72px] flex flex-wrap items-end justify-between gap-10">
          <h2 className="max-w-[720px] font-display text-[clamp(40px,4.5vw,64px)] font-normal leading-[1.05]">
            One studio, from first sketch to final <span className="italic text-brass">key.</span>
          </h2>
          <p className="max-w-[360px] text-base leading-[1.7] text-soft">
            Interiors at the heart, with design and construction under the same roof — so the finished space
            looks exactly like the drawing.
          </p>
        </Reveal>

        <Reveal className="grid gap-px border border-line-dark bg-line-dark md:grid-cols-2">
          <article className="group flex flex-wrap bg-ink transition-colors duration-500 hover:bg-espresso-2 md:col-span-2">
            <div className="relative min-h-[440px] min-w-0 flex-[1.3_1_420px] overflow-hidden">
              {core.image && (
                <Image
                  src={core.image}
                  alt="Hotel lounge interior in olive velvet, walnut panelling and brass"
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.06]"
                />
              )}
            </div>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-center gap-[18px] p-14 max-sm:p-8">
              <span className="self-start bg-brass px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink">
                Our core
              </span>
              <span className="font-display text-[40px] text-brass transition-colors duration-500 group-hover:text-ivory">
                {core.number}
              </span>
              <h3 className="font-display text-[56px] font-normal leading-none">{core.title}</h3>
              <p className="text-[15px] leading-[1.7] text-soft">{core.body}</p>
              <ul className="mt-2 flex flex-col gap-2.5 text-sm text-[#e7e1d3]">
                {core.points?.map((pt) => <li key={pt}>— {pt}</li>)}
              </ul>
            </div>
          </article>

          {rest.map((s) => (
            <article
              key={s.title}
              className="group flex flex-col gap-[18px] bg-ink px-8 pb-12 pt-10 transition-colors duration-500 hover:bg-espresso-2"
            >
              <span className="font-display text-[40px] text-brass transition-colors duration-500 group-hover:text-ivory">
                {s.number}
              </span>
              <h3 className="font-display text-[34px] font-normal leading-none">{s.title}</h3>
              <p className="text-[15px] leading-[1.7] text-soft">{s.body}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
