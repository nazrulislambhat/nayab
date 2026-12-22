import Image from "next/image";
import { materials, projects } from "@/lib/content";

export function MaterialTicker() {
  const words = [...materials, ...materials];
  return (
    <div aria-hidden="true" className="overflow-hidden whitespace-nowrap bg-ink py-[22px] text-brass">
      <div className="anim-marquee inline-flex gap-14 pr-14 font-display text-2xl italic [--marquee-duration:40s]">
        {words.map((w, i) => (
          <span key={i} className="inline-flex items-center gap-14">
            {w}
            <span className="inline-block h-1.5 w-1.5 bg-[#6e5a36]" />
          </span>
        ))}
      </div>
    </div>
  );
}

const gallery = [
  ...projects.map((p) => ({ src: p.image, landscape: Boolean(p.landscape) })),
  { src: "/images/materials.jpg", landscape: true },
];

export function StudioMarquee() {
  const row = [...gallery, ...gallery];
  return (
    <section aria-label="Studio gallery" className="overflow-hidden pb-[150px]">
      <div className="container-site flex flex-wrap items-baseline justify-between gap-6 pb-8">
        <p className="font-display text-[32px] italic">From the studio</p>
        <p className="text-xs uppercase tracking-[0.18em] text-muted">Hover to pause</p>
      </div>
      <div className="anim-marquee anim-marquee-pausable flex w-max gap-5 [--marquee-duration:70s]">
        {row.map((g, i) => (
          <div key={i} className={`relative h-[300px] shrink-0 ${g.landscape ? "w-[450px]" : "w-[240px]"}`}>
            <Image src={g.src} alt="" fill sizes="450px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
