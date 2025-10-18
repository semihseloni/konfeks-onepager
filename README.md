
# Konfeks One‑Pager (Next.js + Tailwind)

A clean, Apple‑style one‑pager with EN/TR/ES, auto‑detect, and hreflang SEO.

## Quick Start

1) Install Node.js 18+.
2) In terminal:

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Deploy (Vercel)

```bash
npm run build
# then connect the repo to Vercel and deploy, or run:
# vercel
```

## Structure

- `app/` — App Router pages (`/`, `/tr`, `/es`)
- `components/KonfeksLanding.tsx` — The entire landing page component
- Tailwind ready (see `app/globals.css`, `tailwind.config.ts`)

## Language Behavior

- `/` defaults to English but auto-detects browser language (TR/ES) and remembers choice.
- `/tr`, `/es` force Turkish or Spanish as default (still user-switchable).

## Where to edit content

Update business copy and tags inside `components/KonfeksLanding.tsx` in the `COPY` object.
Update the contact email at the anchor `mailto:info@konfeks.net` if needed.

## SEO

Hreflang alternates are defined in `app/layout.tsx` metadata.
