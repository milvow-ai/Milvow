# Milvow

The revenue recovery system built only for HVAC. We answer calls, recover lost estimates, and prove ROI with recovered-revenue reporting.

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** — custom dark theme tokens in `app/globals.css`
- **shadcn/ui + Radix** — accessible accordion & dialog primitives
- **Lenis** — smooth scroll (global)
- **GSAP + ScrollTrigger** — pinned scroll-story section
- **Framer Motion** — reveal & micro-interactions
- **lucide-react** — icons

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

Deployed automatically via Vercel on push to `main` (zero-config Next.js detection).

## Project structure

```
app/
  layout.tsx          # fonts, Lenis provider, metadata
  page.tsx            # homepage (all sections)
  book/page.tsx       # Book a Demo route
  fonts/              # self-hosted Clash Display + Satoshi (.woff2)
components/
  layout/             # Nav, Footer, Container
  sections/           # Hero, Problem, RevenueStory, etc.
  ui/                 # Button, Eyebrow, SectionHeading, Reveal
  providers/          # LenisProvider
content/
  site.ts             # ALL editable copy, prices, links — edit here only
lib/                  # cn, lenis, gsap helpers
public/               # favicon, logo placeholder
```

## Editing copy

**All site content lives in `content/site.ts`.** Update phone numbers, pricing, FAQ, testimonials, and CTAs there — components read from this single source.

Placeholders marked with `// TODO` in that file:

- `demoNumber` — live demo phone
- `bookingUrl` — calendar link
- `logo` — final wordmark file
- `testimonials` / proof stats — sample data until live
- `formSubmitEndpoint` — lead webhook URL

## Fonts

Clash Display (headlines) and Satoshi (body) are self-hosted under `app/fonts/` via `next/font/local`. Do not use external font CDNs at runtime.

## Brand notes

- Wordmark **milvow** in nav/footer only — green ring icon is favicon/app icon only
- Single accent: Milvow green (`#12F000`)
- No backend tech names on the public site
