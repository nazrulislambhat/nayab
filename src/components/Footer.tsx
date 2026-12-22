import { services } from "@/lib/content";
import { site } from "@/lib/site";
import { FooterWordmark } from "./FooterWordmark";
import { Wordmark } from "./Wordmark";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Projects" },
  { href: "#process", label: "Process" },
  { href: "#estimate", label: "Estimate" },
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
    <footer className="overflow-hidden border-t border-line pt-[clamp(56px,6vw,96px)]">
      <div className="gutter grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-3">
        <div className="flex items-start gap-4 lg:col-span-3">
          <Wordmark className="text-[26px] leading-none" />
          <ul className="text-[10px] uppercase leading-[1.35] text-muted">
            {services.map((s) => (
              <li key={s.id}>{s.title}</li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <ul className="flex flex-col gap-2">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[22px] font-bold uppercase tracking-[-0.03em] transition-colors hover:text-brass-dark">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex flex-col gap-2 text-[14px] lg:col-span-2 lg:col-start-7">
          {social.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-brass-dark">
                {l.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-start gap-4 lg:col-span-3 lg:col-start-10">
          <p className="text-[14px]">Enquiries</p>
          <a href={`mailto:${site.email}`} className="text-[15px] underline-offset-4 hover:underline">
            {site.email}
          </a>
          <a href="#contact" className="pill">
            Start a project
          </a>
        </div>
      </div>

      <div className="gutter mt-16">
        <div className="flex flex-col gap-3 border-y border-line py-5 text-[10px] uppercase tracking-[0.04em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{site.studioAddress}</span>
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <a href="#top" className="hover:text-ink">
            Back to top
          </a>
        </div>
      </div>

      <FooterWordmark />
    </footer>
  );
}
