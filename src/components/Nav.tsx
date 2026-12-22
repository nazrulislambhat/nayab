"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "./Wordmark";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#estimate", label: "Estimate" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onDark = !solid && !open;

  return (
    <header
      className={`sticky top-0 z-30 h-[88px] transition-[background-color,box-shadow,color] duration-500 ${
        onDark
          ? "bg-transparent text-ivory"
          : "bg-ivory/95 text-ink shadow-[0_1px_0_var(--line)] backdrop-blur-[14px]"
      }`}
    >
      <div className="container-site flex h-full items-center justify-between gap-6">
        <a href="#top" className="text-[26px]" aria-label="Nayab Spaces, back to top">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-10 text-[13px] uppercase tracking-[0.16em]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`transition-colors duration-300 ${onDark ? "hover:text-brass" : "hover:text-brass-dark"}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`hidden px-6 py-3.5 text-[13px] uppercase tracking-[0.14em] transition-colors duration-300 hover:bg-brass hover:text-ink sm:inline-block ${
              onDark ? "bg-ivory text-ink" : "bg-ink text-ivory"
            }`}
          >
            Book a consultation
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-current lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[88px] bottom-0 z-30 bg-ivory lg:hidden">
          <ul className="container-site flex flex-col gap-2 pt-10">
            {[...links, { href: "#contact", label: "Book a consultation" }].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-5 font-display text-4xl text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
