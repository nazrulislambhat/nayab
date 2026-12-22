import { site } from "@/lib/site";
import { Wordmark } from "./Wordmark";

// Cached so the prerendered page can reuse it (Cache Components).
async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await copyrightYear();
  return (
    <footer className="bg-ink pb-10 pt-[72px] text-soft">
      <div className="container-site flex flex-col gap-14">
        <p className="text-[clamp(56px,11vw,168px)] leading-[0.9] text-ivory">
          <Wordmark className="!font-normal !tracking-[0.12em]" accentClassName="!tracking-[0.02em] text-brass" />
        </p>
        <div className="flex flex-wrap justify-between gap-6 border-t border-line-dark pt-7 text-[13px]">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <div className="flex gap-7">
            <a href={site.social.instagram} className="hover:text-ivory">Instagram</a>
            <a href={site.social.pinterest} className="hover:text-ivory">Pinterest</a>
            <a href="#top" className="hover:text-ivory">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
