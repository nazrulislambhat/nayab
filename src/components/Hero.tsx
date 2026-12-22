import Image from "next/image";
import { services } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative -mt-[88px] flex min-h-[900px] items-end overflow-hidden bg-[#2a241e] text-ivory max-md:min-h-[720px]"
    >
      <Image
        src="/images/hero-living.jpg"
        alt="Double-height living room in limestone and fluted walnut with a bouclé sofa"
        fill
        priority
        sizes="100vw"
        className="anim-kenburns object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[rgba(21,17,13,0.5)]" />

      <div className="container-site relative flex flex-wrap items-end justify-between gap-12 pb-24">
        <div className="max-w-[880px]">
          <p className="anim-rise eyebrow mb-7 tracking-[0.3em] text-champagne">
            {services.map((s) => s.title).join(" · ")}
          </p>
          <h1 className="font-display text-[clamp(56px,8.4vw,128px)] font-normal leading-[0.95] tracking-[-0.01em]">
            <span className="anim-rise block [animation-delay:150ms]">Rare spaces,</span>
            <span className="anim-rise block italic text-cream-hi [animation-delay:350ms]">quietly made.</span>
          </h1>
        </div>
        <div className="anim-rise flex max-w-[340px] flex-col gap-7 [animation-delay:600ms]">
          <p className="text-[17px] leading-[1.7]">
            Homes and workplaces shaped with restraint — natural materials, considered light and craft you
            notice slowly.
          </p>
          <a href="#work" className="link-underline self-start text-ivory">
            View selected work
          </a>
        </div>
      </div>
    </section>
  );
}
