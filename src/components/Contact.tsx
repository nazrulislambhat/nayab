"use client";

import { AnimatePresence, motion } from "motion/react";
import { useActionState, useState } from "react";
import { sendEnquiry, type EnquiryState } from "@/app/actions/contact";
import { projectTypes } from "@/lib/content";
import { site, whatsappHref } from "@/lib/site";
import { Reveal } from "./Reveal";
import { TextReveal } from "./TextReveal";

const initial: EnquiryState = { status: "idle" };

const labelCls = "flex flex-col gap-1.5 text-[12px] text-muted";
const fieldCls =
  "border-0 border-b border-gold/70 bg-transparent py-2.5 text-[16px] text-ink outline-none transition-[border-color,box-shadow] duration-300 focus:border-navy focus:shadow-[0_1px_0_0_var(--navy)] focus-visible:outline-none aria-[invalid=true]:border-error";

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
    <section id="contact" aria-labelledby="contact-title" className="tex-paper scroll-mt-[var(--header-h)]">
      <div className="gutter grid gap-14 py-[clamp(100px,10vw,160px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-24">
      <Reveal className="flex min-w-0 flex-col gap-6">
        <TextReveal id="contact-title" text="Start a project" className="display" />
        <p className="max-w-[420px] text-[16px] font-light leading-[1.7] text-navy/80">
          Tell us about your space. We’ll help you plan it, design it and build it.
        </p>
        <dl className="small grid max-w-[420px] grid-cols-[120px_1fr] gap-y-3 pt-4">
          <dt className="text-muted">Email</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="line-link min-h-0 text-[13px] after:bottom-[-2px]">
              {site.email}
            </a>
          </dd>
          <dt className="text-muted">Call or WhatsApp</dt>
          <dd className="flex flex-col">
            {site.phones.map((p) => (
              <a key={p} href={`tel:+91${p.replace(/\s/g, "")}`} className="self-start hover:text-gold-ink">
                {p}
              </a>
            ))}
            {site.whatsappNumber && (
              <a href={whatsappHref()} className="self-start text-gold-ink">
                Message on WhatsApp
              </a>
            )}
          </dd>
          <dt className="text-muted">Studio</dt>
          <dd>
            {site.studioLines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </dd>
        </dl>
      </Reveal>

      <div className="min-w-0">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="sent"
              role="status"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="tex-stone cut flex flex-col gap-3 px-8 py-12"
            >
              <h3 className="title">Thank you</h3>
              <p className="text-[17px] leading-[1.5]">We’ve received your note and will be in touch shortly.</p>
              <button type="button" onClick={() => setDismissed(state)} className="line-link self-start">
                Send another <span className="arrow" aria-hidden="true">→</span>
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
              className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2"
            >
              <label className={labelCls}>
                Name (required)
                <input name="name" type="text" autoComplete="name" required aria-invalid={!!err.name} aria-describedby="err-name" className={fieldCls} />
                <FieldError id="err-name" msg={err.name} />
              </label>
              <label className={labelCls}>
                Phone (required)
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
                className="btn btn-navy justify-self-start sm:col-span-2"
              >
                {pending ? "Sending…" : "Send enquiry"}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
      </div>
    </section>
  );
}
