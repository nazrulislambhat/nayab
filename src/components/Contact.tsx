"use client";

import { AnimatePresence, motion } from "motion/react";
import { useActionState, useState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions/contact";
import { projectTypes } from "@/lib/content";
import { site, studioAddressLine, whatsappHref } from "@/lib/site";
import { Reveal } from "./Reveal";

const initial: EnquiryState = { status: "idle" };

const labelCls = "flex flex-col gap-1.5 text-[13px] text-muted";
const fieldCls =
  "border-0 border-b border-faint bg-transparent py-2.5 text-[17px] text-ink outline-none transition-colors duration-300 focus:border-ink focus-visible:outline-none aria-[invalid=true]:border-error";

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <span id={id} className="text-[13px] text-error">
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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="gutter grid scroll-mt-[var(--header-h)] gap-14 py-[clamp(96px,10vw,180px)] md:grid-cols-12 md:gap-2"
    >
      <Reveal className="flex min-w-0 flex-col gap-6 md:col-span-5">
        <h2 id="contact-title" className="display">
          Start a project
        </h2>
        <p className="max-w-[380px] text-[17px] leading-[1.5] text-muted">
          Tell us about your space. We take on a limited number of projects each year so every one gets our full
          attention.
        </p>
        <dl className="small grid max-w-[380px] grid-cols-[88px_1fr] gap-y-2 pt-2">
          <dt className="text-muted">E-mail</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="border-b border-ink">
              {site.email}
            </a>
          </dd>
          <dt className="text-muted">WhatsApp</dt>
          <dd>
            <a href={whatsappHref()} className="border-b border-ink">
              {site.whatsappNumber || "[YOUR NUMBER]"}
            </a>
          </dd>
          <dt className="text-muted">Studio</dt>
          <dd>{studioAddressLine}</dd>
        </dl>
      </Reveal>

      <div className="min-w-0 md:col-span-6 md:col-start-7">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              role="status"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-3 bg-peach px-8 py-12"
            >
              <h3 className="title">Thank you</h3>
              <p className="text-[17px] leading-[1.5]">We’ve received your note and will be in touch shortly.</p>
              <button type="button" onClick={() => setDismissed(state)} className="chip-link self-start">
                Send another
                <span className="chip" aria-hidden="true">
                  →
                </span>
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
              className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2"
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
                className="min-h-12 justify-self-start bg-charcoal px-7 text-[15px] text-white transition-colors duration-300 hover:bg-rust disabled:opacity-60 sm:col-span-2"
              >
                {pending ? "Sending…" : "Send enquiry"}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
