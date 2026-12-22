"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { projects, services } from "@/lib/content";
import { site } from "@/lib/site";
import { Wordmark } from "./Wordmark";

const links = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Projects" },
  { href: "#process", label: "Process" },
  { href: "#estimate", label: "Estimate" },
  { href: "#contact", label: "Contact" },
];

const menuCards = services.map((s, i) => ({
  title: s.title,
  href: "#services",
  image: [projects[6].image, projects[0].image, projects[5].image][i],
}));

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.6">
      {open ? (
        <path d="M6 1l14 12M20 1L6 13" />
      ) : (
        <>
          <path d="M0 3h26" />
          <path d="M8 11h18" />
        </>
      )}
    </svg>
  );
}

export function Header() {
  const [overHero, setOverHero] = useState(true);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setOverHero(window.scrollY < window.innerHeight - 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const light = overHero && !open;

  return (
    <>
      <header
        className={`gutter fixed inset-x-0 top-0 z-50 flex h-[var(--header-h)] items-center justify-between transition-colors duration-500 ${
          light ? "bg-transparent text-white" : "bg-page text-ink"
        }`}
      >
        <a href="#top" aria-label={`${site.name}, back to top`} className="text-[22px] lg:text-[24px]">
          <Wordmark accentClassName={light ? "text-white" : undefined} />
        </a>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-11 items-center gap-3 text-[13px] uppercase tracking-[0.08em]"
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
            className="gutter fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-page pb-10 pt-[calc(var(--header-h)+32px)]"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-1 flex-col justify-between gap-12 lg:flex-row lg:items-end">
              <nav aria-label="Primary">
                <ul className="flex flex-col gap-1">
                  {links.map((l, i) => (
                    <li key={l.href} className="overflow-hidden">
                      <motion.a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block text-[clamp(40px,6vw,104px)] font-bold uppercase leading-[1.02] tracking-[-0.04em] transition-colors hover:text-brass-dark"
                        initial={reduce ? false : { y: "100%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.8, delay: 0.25 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {l.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>

              <ul className="grid grid-cols-3 gap-3 lg:w-[46%]">
                {menuCards.map((c, i) => (
                  <motion.li
                    key={c.title}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.45 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a href={c.href} onClick={() => setOpen(false)} className="group flex flex-col gap-3">
                      <span className="relative block aspect-[3/4] overflow-hidden rounded-media bg-line">
                        <Image
                          src={c.image}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 15vw, 30vw"
                          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                        />
                      </span>
                      <span className="text-[13px] uppercase tracking-[0.04em] sm:text-[15px]">{c.title}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
