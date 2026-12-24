import Image from "next/image";
import { services } from "@/lib/content";
import { site } from "@/lib/site";
import { Wordmark } from "./Wordmark";

const nav = [
  { href: "#work", label: "Projects" },
  { href: "#approach", label: "Approach" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const social = [
  { href: site.social.instagram, label: "Instagram" },
  { href: site.social.pinterest, label: "Pinterest" },
];

// Cached so the prerendered page can reuse it (Cache Components).
async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await copyrightYear();
  return (
    <footer className="bg-charcoal text-white">
      <div className="relative min-h-[88svh] overflow-hidden">
        <Image src="/images/study.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
        <div className="gutter relative grid gap-12 pt-[calc(var(--header-h)+24px)] md:grid-cols-12 md:gap-2">
          <div className="border-t border-white/35 pt-3 md:col-span-4">
            <p className="small mb-2">Our services</p>
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-[clamp(34px,3.2vw,60px)] leading-[1.08] tracking-[-0.035em] transition-opacity hover:opacity-70">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-white/35 pt-3 md:col-span-8">
            <p className="small mb-2">Explore our</p>
            <a href="#work" className="text-[clamp(26px,2.2vw,40px)] tracking-[-0.03em] transition-opacity hover:opacity-70">
              Projects
            </a>
          </div>
        </div>
      </div>

      <div className="gutter flex flex-col-reverse gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-soft">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" aria-label={`${site.name}, back to top`} className="text-[20px]">
          <Wordmark />
        </a>
      </div>

      <div className="border-t border-line-dark">
        <div className="gutter grid gap-10 py-8 md:grid-cols-12 md:gap-2">
          <div className="small flex flex-col gap-1.5 md:col-span-3">
            <p className="mb-2 text-[15px]">Studio</p>
            <p>{site.studioAddress}</p>
            <p>
              {site.city}, {site.region}
            </p>
            <a href={`mailto:${site.email}`} className="mt-1 self-start border-b border-white">
              E-mail
            </a>
          </div>
          <ul className="flex gap-5 text-[14px] md:col-span-4 md:col-start-9 md:justify-end">
            {social.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="border-b border-white pb-0.5">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="gutter small flex flex-col gap-3 py-6 text-soft sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <a href="#top" className="text-white">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
