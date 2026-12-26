"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/content";
import { site, studioAddressLine } from "@/lib/site";
import { FLOOR_PLAN } from "@/lib/drawings";
import { BrandLockup } from "./Brand";
import { Drawing } from "./Drawing";

const links = [
  { href: "#work", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const ease = [0.16, 1, 0.3, 1] as const;

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.3">
      {open ? <path d="M4 0.5l10 9M14 0.5l-10 9" /> : <path d="M0 2h18M0 8h18" />}
    </svg>
  );
}

/** Fixed blueprint header. It hides while scrolling down past the hero and returns on the way up. The menu opens as a drawer. */
export function Header() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Only react to deliberate scrolls: tiny or jittery movements leave the header as it is.
    const threshold = 8;
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const pastHero = y > window.innerHeight - 80;
      if (!pastHero) {
        setHidden(false);
        last = y;
        return;
      }
      const dy = y - last;
      if (Math.abs(dy) < threshold) return;
      setHidden(dy > 0);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className={`tex-navy fixed inset-x-0 top-0 z-50 flex h-[var(--header-h)] items-center justify-between border-b border-gold/30 px-[max(20px,3.4vw)] transition-transform duration-500 ease-out ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <a href="#top" aria-label={`${site.name}, back to top`}>
          <BrandLockup priority />
        </a>
        <div className="flex items-center gap-8">
          <a href="#contact" className="line-link hidden text-ivory sm:inline-flex">
            Start a project
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
            className="btn btn-gold min-h-11 gap-4 px-4 font-sans text-[13px] font-normal normal-case tracking-normal"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <MenuIcon open={open} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              className="fixed inset-0 z-[44] bg-[rgb(12_14_20/0.6)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="tex-navy fixed bottom-0 right-0 top-[var(--header-h)] z-[45] flex w-full flex-col overflow-y-auto border-l border-gold/40 px-[max(24px,3.4vw)] pb-8 pt-12 sm:w-[min(560px,100vw)]"
              initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
              animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
              exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.8, ease }}
            >
              <Drawing drawing={FLOOR_PLAN} amount={0.1} className="pointer-events-none absolute bottom-24 right-6 w-[300px] text-ivory/15" />
              <p className="small mb-3 text-ivory/60">Our services</p>
              <ul>
                {services.map((s, i) => (
                  <li key={s.id} className="overflow-hidden border-t border-ivory/15">
                    <motion.a
                      href="#services"
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-6 py-4"
                      initial={reduce ? false : { y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease }}
                    >
                      <span className="text-[12px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[clamp(34px,3.4vw,46px)] font-light leading-[1.1] transition-[color,transform] duration-500 group-hover:translate-x-2 group-hover:text-gold">
                        {s.title}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <nav aria-label="Primary" className="mt-8">
                <ul className="flex flex-wrap gap-x-7 gap-y-1">
                  {links.map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.4 + i * 0.05, ease }}
                    >
                      <a href={l.href} onClick={() => setOpen(false)} className="line-link text-[15px] text-ivory/80 hover:text-ivory">
                        {l.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="small mt-auto flex flex-col gap-1 pt-12 text-ivory/70">
                <a href={`mailto:${site.email}`} className="self-start hover:text-ivory">
                  {site.email}
                </a>
                <span>{site.phones[0]}</span>
                <span>{studioAddressLine}</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
