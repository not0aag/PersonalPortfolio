# Alen George | Portfolio

Personal portfolio for **Alen George**, a Software Development and Network Engineering student at Sheridan College in Oakville, Ontario.

Live site: [https://personal-portfolio-nine-delta-43.vercel.app](https://personal-portfolio-nine-delta-43.vercel.app)

## Screenshots

Dark theme:

![Home page in the dark theme](Images/home-dark.png)

Light theme:

![Home page in the light theme](Images/home-light.png)

## Features

- Vite + React + TypeScript single-page app
- Dark and light themes with a persisted toggle and system-preference default
- Home, About, Experience/Education, Projects, Resume, Contact, and 404 pages
- Interactive project showcase with search, category filters, tech filters, and detail routes
- Resume PDF preview and download
- Token-based design system, responsive layout from 320px up, and WCAG-minded accessibility (skip link, visible focus, reduced motion, labeled controls)
- SEO tags, Open Graph/Twitter cards, JSON-LD, `manifest.json`, `robots.txt`, and `sitemap.xml` pointing at this portfolio

## Tech stack

- React 19, React Router, TypeScript
- Vite
- CSS custom properties
- Vitest + Testing Library
- ESLint (including jsx-a11y) and Prettier

## Local setup

```bash
npm install
npm run dev
```

The dev server prints a local URL (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Typecheck and create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest suite once |
| `npm run format` | Format files with Prettier |

## Editing content

Most copy lives in typed data files:

- `src/data/site.ts` — name, contact links, roles, and site URL
- `src/data/projects.ts` — project cards, filters, and detail pages
- `src/data/experience.ts` — internship and education timeline
- `src/data/skills.ts` — grouped skills

Resume PDF: `src/assets/alen-george-resume.pdf`

Images: `src/assets/` and `src/assets/projects/`

## Deployment

This project is set up for Vercel:

1. Import the GitHub repository
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

`vercel.json` rewrites unknown paths to `index.html` so client-side routes keep working.

GitHub Actions workflow `.github/workflows/ci.yml` runs lint, tests, and the production build on push and pull request.

## Content sources

Project descriptions, internship details, education, and contact information come from this repository’s current pages, earlier project listings in git history, and `alenresumemain.pdf`.

## Credit

The original layout was inspired by [soumyajit4419/Portfolio](https://github.com/soumyajit4419/Portfolio). This version is a Vite/React rebuild for Alen George’s own portfolio.
