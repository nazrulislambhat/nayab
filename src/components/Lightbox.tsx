"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/content";

type LightboxProps = {
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export function Lightbox({ index, onClose, onPrev, onNext }: LightboxProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const project = open ? projects[index] : null;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
      else if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [open, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Close project"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer bg-black/85"
          />
          <motion.div
            ref={panelRef}
            className="relative flex max-h-[90vh] w-full max-w-[1040px] flex-wrap overflow-auto rounded-media bg-surface"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="relative aspect-[4/5] min-w-0 flex-[1_1_360px] md:max-w-[460px]">
              <Image
                key={project.slug}
                src={project.image}
                alt={project.alt}
                fill
                sizes="(min-width: 768px) 460px, 100vw"
                style={{ objectPosition: project.focus ?? "50% 50%" }}
                className="object-cover"
              />
            </div>
            <div className="flex flex-[1_1_320px] flex-col gap-[18px] px-11 py-12">
              <p className="caption">
                {project.category}, {project.city}
              </p>
              <h3 id="lightbox-title" className="text-[clamp(30px,3vw,44px)] font-bold uppercase leading-none tracking-[-0.04em]">
                {project.title}
              </h3>
              <p className="text-[15px] text-muted">{project.meta}</p>
              <p className="text-base font-light leading-[1.7]">{project.story}</p>
              <div className="mt-auto flex gap-3 pt-6">
                <button type="button" onClick={onPrev} className="min-h-11 rounded-full border border-line px-5 text-[13px] uppercase tracking-[0.04em] transition-colors hover:border-ink">
                  ← Prev
                </button>
                <button type="button" onClick={onNext} className="min-h-11 rounded-full border border-line px-5 text-[13px] uppercase tracking-[0.04em] transition-colors hover:border-ink">
                  Next →
                </button>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="absolute right-3.5 top-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white"
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
