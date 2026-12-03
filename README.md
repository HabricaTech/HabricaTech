# Habrica Tech — Company Portfolio Website

Professional multi-page company website for **Habrica Tech**, a software development and digital solutions partner.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 with custom design tokens (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)
- **Icons & Motion:** `lucide-react` and `framer-motion` (with reduced-motion support)

## Pages

- `/` — Home (Hero with interactive multi-view software showcase, Services overview, Featured projects, Why Habrica Tech, 5-step Development Process, CTA)
- `/about` — Mission, Vision, core values, multidisciplinary team capabilities, and delivery methodology
- `/services` — Dedicated sections for all 10 core services with problem solved, benefits, approach, deliverables, and direct inquiry deep-links
- `/work` — Filterable portfolio of reference architectures and software builds (`src/data/projects.ts`)
- `/work/[slug]` — Full case study view with interactive interface/architecture blueprint switcher
- `/contact` — Validated project inquiry form backed by `POST /api/contact`

## Contact Form Backend (`POST /api/contact`)

Submitted inquiries are validated on both client and server (`src/lib/contact-validation.ts`), persisted server-side to `data/inquiries.ndjson` with a generated reference ID (`HAB-XXXXXX`), and optionally forwarded to `CONTACT_WEBHOOK_URL` when configured.

## Expanding the Portfolio

Add a new `ProjectItem` entry in `src/data/projects.ts` and reuse or add a preview UI variant in `src/components/ProjectMockup.tsx`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
