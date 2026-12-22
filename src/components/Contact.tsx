"use client";

import { AnimatePresence, motion } from "motion/react";
import { useActionState, useState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions/contact";
import { projectTypes } from "@/lib/content";
import { site, whatsappHref } from "@/lib/site";
import { Reveal } from "./Reveal";

const initial: EnquiryState = { status: "idle" };

const labelCls = "flex flex-col gap-2 text-[11px] uppercase tracking-[0.06em] text-muted";
const fieldCls =
  "border-0 border-b border-faint bg-transparent py-2.5 text-[17px] normal-case tracking-normal text-ink outline-none transition-colors duration-300 focus:border-ink focus-visible:outline-none aria-[invalid=true]:border-error";

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <span id={id} className="text-[13px] normal-case tracking-normal text-error">
      {msg}
    </span>
  );
}

export function Contact() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const [dismissed, setDismissed] = useState<EnquiryState | null>(null);
  const sent = state.status === "success" && dismissed !== state;
  const err = state.status === "error" ? state.fieldErrors ?? {} : {};

  return (
    <section id="contact" aria-labelledby="contact-title" className="gutter grid scroll-mt-[var(--header-h)] gap-16 py-[clamp(96px,10vw,180px)] lg:grid-cols-12 lg:gap-3">
      <Reveal className="flex min-w-0 flex-col gap-8 lg:col-span-5">
        <h2 id="contact-title" className="label-xl">
          Contact
        </h2>
        <p className="statement max-w-[12ch]">
          Let’s begin with <span className="accent">a conversation.</span>
        </p>
        <p className="max-w-[400px] text-[15px] leading-[1.65] text-muted">
          Tell us about your space. We take on a limited number of projects each year so every one gets our full
          attention.
        </p>
        <div className="flex flex-col gap-3 pt-3 text-[15px]">
          <a href={`mailto:${site.email}`} className="self-start underline-offset-4 hover:text-brass-dark hover:underline">
            {site.email}
          </a>
          <a href={whatsappHref()} className="self-start underline-offset-4 hover:text-brass-dark hover:underline">
            WhatsApp: {site.whatsappNumber || "[YOUR NUMBER]"}
          </a>
          <span className="text-muted">Studio: {site.studioAddress}</span>
        </div>
      </Reveal>

      <div className="min-w-0 lg:col-span-6 lg:col-start-7">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              role="status"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              className="flex flex-col gap-3.5 rounded-media bg-surface px-11 py-14"
            >
              <span aria-hidden="true" className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-ink text-white">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <h3 className="mt-2 text-[32px] font-bold uppercase tracking-[-0.04em]">Thank you</h3>
              <p className="text-base leading-[1.7] text-muted">We’ve received your note and will be in touch shortly.</p>
              <button
                type="button"
                onClick={() => setDismissed(state)}
                className="self-start border-b border-current pb-1 text-[13px] uppercase tracking-[0.04em]"
              >
                Send another
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              action={action}
              noValidate
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 gap-x-6 gap-y-[30px] sm:grid-cols-2"
            >
              <label className={labelCls}>
                Name *
                <input name="name" type="text" autoComplete="name" required aria-invalid={!!err.name} aria-describedby="err-name" className={fieldCls} />
                <FieldError id="err-name" msg={err.name} />
              </label>
              <label className={labelCls}>
                Phone *
                <input name="phone" type="tel" autoComplete="tel" required aria-invalid={!!err.phone} aria-describedby="err-phone" className={fieldCls} />
                <FieldError id="err-phone" msg={err.phone} />
              </label>
              <label className={labelCls}>
                Email
                <input name="email" type="email" autoComplete="email" aria-invalid={!!err.email} aria-describedby="err-email" className={fieldCls} />
                <FieldError id="err-email" msg={err.email} />
              </label>
              <label className={labelCls}>
                Project type
                <select name="projectType" defaultValue={projectTypes[0]} className={fieldCls}>
                  {projectTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className={`${labelCls} sm:col-span-2`}>
                Tell us about your space
                <textarea name="message" rows={4} className={`${fieldCls} resize-y`} />
              </label>
              {/* Honeypot */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Company
                  <input name="company" type="text" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              {state.status === "error" && state.message && (
                <p role="alert" className="text-sm text-error sm:col-span-2">
                  {state.message}
                </p>
              )}
              <button
                type="submit"
                disabled={pending}
                className="pill justify-self-start disabled:opacity-60 sm:col-span-2"
              >
                {pending ? "Sending…" : <>Send enquiry <span aria-hidden="true">→</span></>}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
