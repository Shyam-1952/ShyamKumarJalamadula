# Shyam Kumar Jalamadula — Portfolio

Personal portfolio website for **Shyam Kumar Jalamadula** (*Executive - Software Support · Azure & DevOps Engineering*), built with React, TypeScript, Tailwind CSS, Vite, and Framer Motion.

**Live site:** https://shyam-1952.github.io/ShyamKumarJalamadula/

## Key Features

- **Editorial Dual-Theme Design System:** Semantic CSS custom properties power both warm-obsidian dark mode and paper-white light mode with WCAG AA+ calibrated contrast.
- **Instant First Contentful Paint:** No blocking intro splash screens; fast, accessible layout with `prefers-reduced-motion` support.
- **Interactive Delivery Blueprint:** Explore each stage of the production Azure / AKS workflow right in the hero.
- **Structured Sections:** About & Operating Principles, Filterable Capability Matrix, Experience, Selected Work (with vector preview thumbnails and inspectable code), Interactive Case Studies (Overview / Architecture / Configuration), and multi-client Contact (Gmail, Outlook, Mail App, Copy draft, or optional serverless endpoint).
- **Keyboard & Accessibility First:** Skip link, WAI-ARIA tab semantics (`Arrow`, `Home`, `End`), `⌘K / Ctrl+K` command palette, semantic HTML, and dedicated print/PDF resume styling.

## Local Development

```bash
npm install
npm run dev
```

Typecheck and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Customization Checklist

Most portfolio details live in `src/data/profile.ts` and sibling files under `src/data/`:

- **LinkedIn URL:** Set `linkedinUrl` and `linkedinLabel` in `src/data/profile.ts`.
- **Static PDF Resume:** Place your PDF in `public/` (e.g., `public/Shyam_Kumar_Resume.pdf`) and set `resumePdfUrl: "./Shyam_Kumar_Resume.pdf"`.
- **Direct Contact Form Backend:** Set `formEndpoint` (e.g., Formspree or Web3Forms URL) in `src/data/profile.ts` to submit directly instead of opening Gmail/Outlook.
- **Education & Certifications:** Add entries to `education` and `certifications` arrays in `src/data/profile.ts` — the sections automatically appear once populated.
- **Metrics:** Update `heroMetrics` in `src/data/profile.ts` with verified baselines and timeframes.

## Deployment

Pushes to `main` automatically run `npm ci`, `npm run build` (`tsc --noEmit && vite build`), and deploy `./dist` to GitHub Pages via `.github/workflows/static.yml`.
