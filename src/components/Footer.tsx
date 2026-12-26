import { services } from "@/lib/content";
import { BUILDING_SECTION } from "@/lib/drawings";
import { site } from "@/lib/site";
import { BrandLogo } from "./Brand";
import { Drawing } from "./Drawing";

const nav = [
  { href: "#work", label: "Projects" },
  { href: "#approach", label: "Approach" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

// Cached so the prerendered page can reuse it (Cache Components).
async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

const colTitle = "eyebrow mb-4 text-[10px] text-gold";
const linkCls = "line-link min-h-0 py-1 text-[14px] text-ivory/90 after:bottom-0.5 hover:text-ivory";

/** Blueprint footer: logo, links and studio details over a building section that draws itself in. */
export async function Footer() {
  const year = await copyrightYear();
  return (
    <footer className="tex-navy relative overflow-hidden">
      <div className="gutter pt-[clamp(80px,8vw,110px)]">
        <div className="flex flex-col gap-14 lg:flex-row lg:justify-between">
          <div className="max-w-[320px]">
            <a href="#top" aria-label={`${site.name}, back to top`} className="inline-block">
              <BrandLogo className="h-auto w-[210px]" />
            </a>
            <p className="mt-7 text-[17px] font-light leading-[1.6] text-ivory/80">
              Design, construction and interiors, from first sketch to final key.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-14 gap-y-10 sm:grid-cols-3">
            <div>
              <p className={colTitle}>Services</p>
              <ul>
                {services.map((s) => (
                  <li key={s.id}>
                    <a href="#services" className={linkCls}>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <nav aria-label="Footer">
              <p className={colTitle}>Explore</p>
              <ul>
                {nav.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={linkCls}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="col-span-2 sm:col-span-1">
              <p className={colTitle}>Studio</p>
              <address className="text-[14px] not-italic leading-[1.9] text-ivory/90">
                {site.studioLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                {site.phones.map((p) => (
                  <a key={p} href={`tel:+91${p.replace(/\s/g, "")}`} className="block hover:text-gold">
                    {p}
                  </a>
                ))}
                <a href={`mailto:${site.email}`} className={linkCls}>
                  {site.email}
                </a>
              </address>
            </div>
          </div>
        </div>
        <div className="small mt-14 flex flex-col gap-3 text-ivory/60 sm:flex-row sm:justify-between">
          <span>
            © {year} {site.name}
          </span>
          <a href="#top" className="hover:text-ivory">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
      <Drawing drawing={BUILDING_SECTION} amount={0.2} className="mt-10 block h-auto w-full text-gold/60" />
    </footer>
  );
}
