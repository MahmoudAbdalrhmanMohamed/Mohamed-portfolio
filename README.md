# Mohamed Abdelrahman Mohamed — Junior HR Specialist Portfolio (Resux)

Bilingual (**English LTR / Arabic RTL**) personal portfolio built with **Resux**, featuring a custom architectural design system, self-hosted variable fonts with zero-CLS fallbacks, multi-page View Transitions, and complete **SEO**, **GEO**, **AEO**, and **OpenGraph** coverage alongside bundled ATS CVs (PDF & Word).

## Routes

- `/` — Executive overview, candidate dossier, verified credentials, HR workflows, recruiter FAQ, and direct contact
- `/about` — Candidate perspective, honest entry-level positioning, and hiring logistics
- `/qualifications` — B.Sc. MIS (2025, Good – High), Occupational Health & Safety (HSE) Certificate, Military Service (2025–2026, Exemplary Conduct), and timeline
- `/skills` — Filterable competencies across HR Fundamentals, MIS & Systems, HSE Compliance, and Personal Strengths + Day-1 HR operational workflows
- `/contact` — Direct phone, WhatsApp, email copy actions, ATS CV suite (`EN`/`AR` PDF & DOCX), and quick inquiry builder
- `/api/profile` — Machine-readable JSON candidate endpoint

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run test:seo
```

Update `NUXT_PUBLIC_SITE_URL` (and `SITE_URL` in `shared/seo.ts`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, and `public/llms-full.txt`) with your production domain before deploying.
