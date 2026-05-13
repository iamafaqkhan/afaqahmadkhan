# Afaq Ahmad Khan — Portfolio

Premium, dark-first portfolio for an AI/ML + software engineering profile. Built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, **TypeScript**, and **ShadCN UI** (Base UI primitives).

Content is driven from `src/data/portfolio.ts`, which was populated from the CV (name, education, skills, projects, contact, technologies, and achievement-style highlights). Update that file when your experience or links change.

## Features

- Full-viewport hero with gradient name treatment, typing animation, and magnetic CTAs
- Glassmorphism panels, animated grid, floating orbs, cursor-follow glow, scroll progress
- Sections: About, Skills (categorized progress bars), Projects, Timeline (education + builds), Achievements, Contact
- Accessible skip link, reduced-motion support, semantic landmarks
- Contact form with honeypot; optional **Resend** delivery via `/api/contact`
- SEO metadata, OpenGraph/Twitter basics, JSON-LD `Person` schema
- CV download from `public/Afaq_Ahmad_Khan_CV.pdf` (replace this file if your résumé updates)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint
```

## Environment variables

Copy `.env.example` to `.env.local` and adjust:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for `metadataBase` and JSON-LD |
| `NEXT_PUBLIC_EDU_KERNEL_DEMO_URL` | Enables the **Live demo** button on Edu-Kernel when set |
| `RESEND_API_KEY` | Send contact form email through Resend |
| `RESEND_FROM_EMAIL` | Verified sender in Resend (default uses Resend onboarding domain) |
| `CONTACT_INBOX_EMAIL` | Destination inbox for contact submissions |

If Resend is not configured, the API returns `{ ok: true, mode: "mailto" }` and the UI nudges visitors toward the direct mail link.

## Deploying on Vercel

1. Push this repository to GitHub (or connect your local project in the Vercel dashboard).
2. Create a new Vercel project; framework preset **Next.js** is detected automatically.
3. Add environment variables in **Project → Settings → Environment Variables** (at minimum `NEXT_PUBLIC_SITE_URL` using your production domain).
4. Deploy. After the first deployment, set `NEXT_PUBLIC_SITE_URL` to the final `.vercel.app` or custom domain and redeploy so metadata and JSON-LD stay accurate.

## Project structure (high level)

- `src/app/` — App Router entry, global styles, layout metadata, contact API route
- `src/data/portfolio.ts` — Single source of truth for copy, skills, projects, timeline
- `src/components/portfolio/` — Page sections and chrome (nav, footer, hero, etc.)
- `src/components/effects/` — Ambient visuals (grid, orbs, cursor glow, scroll bar)
- `src/components/ui/` — ShadCN-generated primitives

## Customization notes

- **GitHub project links** currently point to your profile URL; swap in per-repository URLs inside `projects` in `portfolio.ts` when ready.
- **Lucide** no longer ships some brand icons in recent versions; GitHub/LinkedIn rows use `FolderGit2` / `Link2` as neutral stand-ins.
- Flutter/Android rows are labeled as growth areas to match the requested categories without overstating CV content.

## Reference

Layout and motion were inspired by the smooth, futuristic feel of [Angira Ronan’s portfolio](https://angira-portfolio-47462643941.europe-west1.run.app/) without copying its structure or assets.
