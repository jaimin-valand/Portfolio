# Jaimin Valand · Portfolio

Personal portfolio covering three areas of my work: data and business analytics, AI engineering and automation, and commercial web builds.

**Live site:** https://jaimin-valand.github.io/Portfolio/

## What's on the site

- **Project grid** filtered by area, with an Executive view (business outcomes) and an Architect view (system design).
- **Case study drawer** for each project: the problem, the approach, the data flow and the reliability controls.
- **Interactive sandboxes**: an AI gateway routing simulator, NHS prescribing cohort explorer and the commercial build workflows.
- **Code on GitHub**: public repositories I've built, from analytics dashboards to a database engine, a Redis-style server and a C compiler.
- **Quick jump** (`Ctrl + K` / `⌘ K`) to search projects, filters and repositories from the keyboard.

## Tech stack

Next.js (App Router, static export), React, strict TypeScript, Tailwind CSS, Framer Motion and lucide-react. Diagrams are hand-built inline SVG, so the site has no image dependencies.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

This writes a static site to `out/`. In production the site is served from the `/Portfolio` base path for GitHub Pages.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the static export and publishes it to GitHub Pages.

## Project structure

```
src/
  app/                    page, layout and global styles
  components/
    bento/                project cards, sandboxes, repository showcase
    interactive/          command palette, view toggle, case study drawer
    layout/               navbar, footer, container
  data/projects.ts        all project, metric and repository content
  types/portfolio.ts      shared TypeScript types
```

All content lives in `src/data/projects.ts`, so adding a project or repository is a data change, not a component change.

## Contact

j.valand@outlook.com · [LinkedIn](https://www.linkedin.com/in/jaimin-valand) · [GitHub](https://github.com/jaimin-valand)
