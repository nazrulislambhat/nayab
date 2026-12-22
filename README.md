# Nayab Spaces

Website for **Nayab Spaces** (nayabspaces.com): a premium studio for **interiors** (core), **design** and **construction**.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS 4, with design tokens in `src/app/globals.css` |
| Motion | [Motion](https://motion.dev) (`motion/react`) |
| Fonts | Hanken Grotesk (type) + Cormorant Garamond italic (accent words) via `next/font/google` |
| Content | Typed data in `src/lib/content.ts` (no CMS for now) |
| Contact form | Server Action + Zod validation + [Resend](https://resend.com) email |
| Hosting | Vercel |

## Design rules

- Fluid layout: side gutters are 7.5vw (min 24px) via `.gutter`; desktop sections use a 12-column grid.
- Corners: images and panels use 8px (`rounded-media`); buttons and chips are pills (`.pill`, `rounded-full`).
- Type: bold uppercase section labels (`.label-xl`), light statements (`.statement`) with serif italic accent words (`.accent`).
- Colours come from tokens only (`bg-page`, `text-ink`, `text-brass-dark`…). Use brass `#C4A46C` on dark backgrounds only, and brass-dark `#74592B` on light ones.
- Respect `prefers-reduced-motion`: every animation has a still fallback, and the welcome screen is skipped.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

Open http://localhost:3000.

## Images

The portfolio photos live in `public/images/`:

`hero-living.jpg`, `kitchen.jpg`, `bedroom.jpg`, `dining.jpg`, `bath.jpg`, `foyer.jpg`, `study.jpg`, `lounge.jpg`, `materials.jpg`

The current files are **low-resolution example images**. Replace them with full-size exports (about 2000px on the long edge), keeping the same filenames.

## Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, digits only, with country code |
| `RESEND_API_KEY` | Resend API key for contact emails |
| `CONTACT_TO_EMAIL` | Where enquiries are delivered |
| `CONTACT_FROM_EMAIL` | Verified sender in Resend |

Without the Resend variables, the contact action logs the enquiry and returns success, so the UI can be built locally.

## Structure

```
src/
  app/
    actions/contact.ts   # contact form server action
    globals.css          # tokens, Tailwind theme, global rules
    layout.tsx           # fonts + metadata
    page.tsx             # home page (composes the sections)
  components/            # Nav, Hero, Marquees, Intro, Work, Lightbox, Services,
                         # Process, Estimator, Contact, Footer, WhatsAppWidget, Reveal
  lib/
    content.ts           # projects, services, process, estimator options
    estimate.ts          # estimator types + getEstimateRange() stub
    site.ts              # site config (email, WhatsApp, socials)
public/images/           # portfolio photography
```

## Roadmap

- [x] Full landing page: hero, material ticker, work grid + lightbox, studio marquee, services, process, estimator preview, contact, footer
- [x] WhatsApp widget
- [ ] Replace example photos with full-resolution images
- [ ] Estimation tool with real rates (`src/lib/estimate.ts`)
- [ ] Project detail pages
