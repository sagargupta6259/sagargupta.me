# Developer Portfolio — Sagar Kumar Gupta

A modern, dark-theme personal developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Centralized Config:** Edit all profile details, social links, skills, projects, timeline entries, achievements, and GitHub username in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Interactive Projects & Filters:** Filter across `All Projects`, `Web Development`, `C++ / DSA`, `Open Source`, and `Other Projects`, with a project detail modal.
- **GitHub Telemetry API (`/api/github`):** Fetches live profile stats, public repositories, and recent public activity with graceful rate-limit/offline fallback.
- **Validated Contact API (`/api/contact`):** Supports Resend (`RESEND_API_KEY` + `CONTACT_TO_EMAIL`), webhook forwarding (`CONTACT_WEBHOOK_URL`), or server-logged demo mode.
- **Accessible & Responsive:** Sticky scroll-spy navbar, mobile drawer, keyboard-accessible dialogs, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` if you want to enable optional integrations:

- `GITHUB_TOKEN` — higher GitHub REST API rate limits
- `RESEND_API_KEY` & `CONTACT_TO_EMAIL` — live contact form email delivery
- `CONTACT_WEBHOOK_URL` — alternative webhook forwarding (e.g. Formspree)
