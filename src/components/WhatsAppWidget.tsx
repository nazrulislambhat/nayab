"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { whatsappHref } from "@/lib/site";
import { Wordmark } from "./Wordmark";

function WhatsAppGlyph() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.7-.3z" />
    </svg>
  );
}

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-7 right-7 z-40 flex flex-col items-end gap-3.5 max-sm:bottom-4 max-sm:right-4">
      <AnimatePresence>
        {open && (
          <motion.div
            id="wa-panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="w-[300px] origin-bottom-right overflow-hidden bg-ivory shadow-[0_24px_60px_rgba(21,17,13,0.28)]"
          >
            <div className="flex flex-col gap-1 bg-ink px-[22px] py-5 text-ivory">
              <Wordmark className="text-[22px] !tracking-[0.14em]" accentClassName="!tracking-[0.02em] text-brass" />
              <span className="text-[13px] text-soft">Design studio · WhatsApp</span>
            </div>
            <div className="flex flex-col gap-4 p-[22px]">
              <p className="bg-white px-4 py-3.5 text-[15px] leading-[1.6] text-ink">
                Hello! Share a few details about your space and we’ll get back to you.
              </p>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-whatsapp p-3.5 text-center text-sm font-medium tracking-[0.04em] text-whatsapp-ink transition-opacity hover:opacity-90"
              >
                Start chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="wa-panel"
        aria-label={open ? "Close WhatsApp chat" : "Chat with Nayab Spaces on WhatsApp"}
        className="flex items-center gap-3 bg-ink py-2.5 pl-2.5 pr-[22px] text-sm text-ivory shadow-[0_12px_32px_rgba(21,17,13,0.28)] max-sm:pr-2.5"
      >
        <span className="anim-ring flex h-[42px] w-[42px] items-center justify-center bg-whatsapp">
          <WhatsAppGlyph />
        </span>
        <span className="max-sm:hidden">{open ? "Close" : "Chat with us"}</span>
      </button>
    </div>
  );
}
