# Nayab Spaces

Website for **Nayab Spaces** (nayabspaces.com): a premium studio for **interiors** (core), **design** and **construction**.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS 4, with design tokens in `src/app/globals.css` |
| Motion | [Motion](https://motion.dev) (`motion/react`) |
| Fonts | Geist via `next/font/google` |
| Content | Typed data in `src/lib/content.ts` (no CMS for now) |
| Contact form | Server Action + Zod validation + [Resend](https://resend.com) email |
| Hosting | Vercel |

## Design rules

- Fluid layout: side gutters are 3vw (min 20px) via `.gutter`; desktop sections use a 12-column grid.
- Square corners. The only rounded shapes are the small round arrow chips (`.chip-link`) and the 4px menu button.
- Palette: white page, charcoal (`bg-charcoal`) for the intro, menu and footer, and five muted colours for panels: taupe, rust, mist, sage, peach. Rust is also the accent on white. Use tokens only.
- Type: one family (Geist) at regular weight; hierarchy comes from size (`.display`, `.title`, `.small`).
- Respect `prefers-reduced-motion`: every animation has a still fallback and the intro is skipped. The intro also only plays once per browser session.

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

The current files are **stand-in stock photos** from Unsplash (free under the [Unsplash License](https://unsplash.com/license)), 1800 to 2880px wide. They are not Nayab projects. Replace them with your own full-size exports (about 2000 to 3000px on the long edge), keeping the same filenames. `next/image` serves each visitor a resized copy, so large originals don't slow the page.

| File | Unsplash photo |
| --- | --- |
| `hero-living.jpg` | [Ez7fz5mavj0](https://unsplash.com/photos/Ez7fz5mavj0) |
| `kitchen.jpg` | [97LlspsCg-s](https://unsplash.com/photos/97LlspsCg-s) |
| `bedroom.jpg` | [safXxEsD-fs](https://unsplash.com/photos/safXxEsD-fs) |
| `dining.jpg` | [M-W4Y75QJBI](https://unsplash.com/photos/M-W4Y75QJBI) |
| `bath.jpg` | [_EienJTUSWI](https://unsplash.com/photos/_EienJTUSWI) |
| `foyer.jpg` | [WT_5bdQ3YGc](https://unsplash.com/photos/WT_5bdQ3YGc) |
| `study.jpg` | [215SIoyvohA](https://unsplash.com/photos/215SIoyvohA) |
| `lounge.jpg` | [b-d32WGs6vA](https://unsplash.com/photos/b-d32WGs6vA) |
| `materials.jpg` | [jRQ-YugzjWE](https://unsplash.com/photos/jRQ-YugzjWE) |

When you swap a photo, update its `alt` text in `src/lib/content.ts` to describe the new picture.

## Logo, icons and SEO

The logo is a square tile with the N cut out of it, next to the NAYAB SPACES wordmark. In the site it is drawn in code (`LogoMark` and `Wordmark` in `src/components/Wordmark.tsx`), so it takes the colour of the text around it.

| File | Use |
| --- | --- |
| `public/brand/logo.png`, `logo-white.png` | Full logo for documents, email signatures and social profiles |
| `public/brand/logo-mark.svg` | The tile on its own, as a vector |
| `src/app/favicon.ico`, `icon.svg` | Browser tab icon (the SVG turns white in dark mode) |
| `src/app/apple-icon.png`, `public/brand/icon-192.png`, `icon-512.png` | Home-screen icons for iPhone and Android |
| `src/app/opengraph-image.jpg` | 1200×630 preview shown when the site is shared on WhatsApp, LinkedIn, X and others |

Page titles, the description and social tags are in `src/app/layout.tsx`. The wording comes from `site.tagline` and `site.description` in `src/lib/site.ts`. The site also serves `/sitemap.xml` (with every photo), `/robots.txt`, a web app manifest and a 404 page.

The structured data in `src/lib/structured-data.ts` describes the studio for Google. It skips any value in `src/lib/site.ts` that is still a placeholder, so fill in the city, studio address and social profile links there and they will be added automatically. Set `NEXT_PUBLIC_SITE_URL` to the real domain in production, because canonical links, the sitemap and share images are built from it.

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
                         # Process, Contact, Footer, WhatsAppWidget, Reveal
  lib/
    content.ts           # projects, services, process
    site.ts              # site config (email, WhatsApp, socials)
public/images/           # portfolio photography
```

## Roadmap

- [x] Full landing page: hero, material ticker, work grid + lightbox, studio marquee, services, process, contact, footer
- [x] WhatsApp widget
- [ ] Replace the stand-in stock photos with Nayab project photos
- [ ] Project detail pages
