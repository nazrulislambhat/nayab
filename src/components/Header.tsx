"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/content";
import { site, studioAddressLine } from "@/lib/site";
import { Wordmark } from "./Wordmark";

const links = [
  { href: "#work", label: "Projects" },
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

/** Fixed header. Light over the hero; on the page it hides while scrolling down and returns on the way up. */
export function Header() {
  const [overHero, setOverHero] = useState(true);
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
      setOverHero(!pastHero);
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

  const light = overHero || open;

  return (
    <>
      <header
        className={`gutter fixed inset-x-0 top-0 z-50 flex h-[var(--header-h)] items-center justify-between transition-[transform,background-color,color] duration-500 ease-out ${
          light ? "bg-transparent text-white" : "bg-page text-ink"
        } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <a href="#top" aria-label={`${site.name}, back to top`} className="text-[15px]">
          <Wordmark />
        </a>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
          className={`flex min-h-11 items-center gap-4 rounded-[4px] px-3.5 text-[13px] backdrop-blur-md transition-colors ${
            light ? "bg-charcoal/55 text-white hover:bg-charcoal/80" : "bg-chip text-ink hover:bg-line"
          }`}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <MenuIcon open={open} />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="gutter fixed inset-0 z-[45] flex flex-col justify-between gap-12 overflow-y-auto bg-charcoal pb-8 pt-[calc(var(--header-h)+40px)] text-white"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="grid gap-12 border-t border-line-dark pt-4 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="small mb-3 text-soft">Our services</p>
                <ul>
                  {services.map((s, i) => (
                    <li key={s.id} className="overflow-hidden">
                      <motion.a
                        href="#services"
                        onClick={() => setOpen(false)}
                        className="block text-[clamp(38px,4.4vw,80px)] leading-[1.06] tracking-[-0.035em] transition-colors hover:text-peach"
                        initial={reduce ? false : { y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.9, delay: 0.25 + i * 0.07, ease }}
                      >
                        {s.title}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
              <nav aria-label="Primary" className="md:col-span-4 md:col-start-7">
                <p className="small mb-3 text-soft">Explore</p>
                <ul className="flex flex-col gap-1">
                  {links.map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.4 + i * 0.05, ease }}
                    >
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="text-[clamp(24px,2vw,36px)] tracking-[-0.03em] text-soft transition-colors hover:text-white"
                      >
                        {l.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="small flex flex-wrap justify-between gap-4 border-t border-line-dark pt-4 text-soft">
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
              <span>{studioAddressLine}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
