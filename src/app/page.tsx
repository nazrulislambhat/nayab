import { services } from "@/lib/content";
import { site } from "@/lib/site";

// Placeholder home page for the initial commit: brand and tokens only.
// The full landing page (hero, work, services, process, estimator, contact, WhatsApp widget) is built next.
// Cached so the prerendered page can reuse it (Cache Components).
async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Home() {
  const year = await copyrightYear();
  return (
    <main className="flex flex-1 flex-col">
      <section className="flex flex-1 items-end bg-ink text-ivory">
        <div className="container-site flex flex-wrap items-end justify-between gap-12 pb-24 pt-40">
          <div className="max-w-[880px]">
            <p className="eyebrow mb-7 text-champagne">
              {services.map((s) => s.title).join(" · ")}
            </p>
            <h1 className="font-display text-[clamp(56px,8.4vw,128px)] font-normal leading-[0.95] tracking-[-0.01em]">
              Rare spaces,
              <span className="block italic text-cream-hi">quietly made.</span>
            </h1>
          </div>
          <div className="flex max-w-[340px] flex-col gap-7">
            <p className="text-[17px] leading-[1.7] text-soft">
              Homes and workplaces shaped with restraint — natural materials,
              considered light and craft you notice slowly.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="self-start border-b border-current pb-1.5 text-[13px] uppercase tracking-[0.16em] text-ivory transition-[letter-spacing] duration-400 hover:tracking-[0.24em]"
            >
              {site.email}
            </a>
          </div>
        </div>
      </section>
      <footer className="border-t border-line-dark bg-ink py-8 text-[13px] text-soft">
        <div className="container-site flex justify-between gap-6">
          <span className="font-display text-xl tracking-[0.18em] text-ivory">
            NAYAB<span className="italic tracking-[0.04em] text-brass"> spaces</span>
          </span>
          <span>© {year} {site.name}</span>
        </div>
      </footer>
    </main>
  );
}
