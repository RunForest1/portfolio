# portfolio

*[Читать на русском](./README.ru.md)*

This is my personal portfolio and web resume: Nikita, a frontend developer from
Tomsk. It opens with who I am and what I have done commercially, then shows the
projects themselves — each with a case study covering the problem, the solution
and the outcome. It is one scrolling homepage plus a dedicated page per project.

The site is also a demo of my frontend work in its own right, so I hold it to the
same standard as anything I would ship for a client: content comes first, effects
never get in the way, and the 3D background is decorative, lazy-loaded and can be
switched off completely.

Live: <https://runforest1.github.io/portfolio/>

## Why I built it

I wrote this for technical recruiters, team leads and potential clients — people
who mostly open it on a phone and spend about 40 seconds. The first screen should
work as a resume: name, role, commercial experience and contacts. The next part
answers "where have I worked, what did I do, and what can I build", and the end
shows the projects with source code.

That gave me two hard rules:

1. **The site is a showcase of skill.** Janky animation, choppy scrolling or four
   seconds to first paint hurt more than having no 3D at all.
2. **Content beats effect.** The background must never get in the way of reading,
   clicking, or keyboard navigation.

## What's on the site

- **Hero / resume** — name, role, one year of commercial experience, location,
  a short summary and calls to action: projects, contact, resume.
- **Experience** — commercial work in Tomsk (company name is not public), the
  actual tasks: a Bitrix XML parser, catalog infoblocks, HTML/CSS/SCSS/Bootstrap,
  React interfaces for a desktop product, an in-house UI kit in Storybook. Then
  independent development since 2023: pet projects, study and practice. Education
  is here too: Tomsk State University, Applied Informatics, 2023–2027.
- **Contacts** — moved above the projects: email with one-click copy,
  GitHub/Telegram links, availability and location. No form: a mailto link is
  more honest than a form without a handler.
- **Work** — a curated grid of three projects: Nursery (featured, two columns),
  Ranger and Reflecsion. The list is hand-maintained in `src/data/projects.ts`,
  not pulled from GitHub: an auto-feed drags in forks, coursework and unfinished
  repos and takes away control over the cover and description, which is exactly
  what sells a project. Live GitHub data (last push, stars, primary language) is
  layered on top via `links.repo`, but never decides which projects appear. The
  technology filter lives in the URL (`?tech=react`) and is collapsed into a
  `<details>` so it does not crowd the grid.
- **Case pages** (`/work/:slug/`) — problem / solution / outcome / lessons, key
  results, a gallery and previous/next navigation. The 3D background is muted
  here: this is a reading page.
- **Resume** (`/resume/`) — a print-friendly A4 version built from the same data
  as the homepage. "Download PDF" opens the browser print dialog, where it can
  be saved as PDF. The page is `noindex, nofollow` and disallowed in `robots.txt`.
- **Navigation** — anchor links plus a GitHub link, docked as a widget on the
  right edge of the screen; collapses into a menu button on mobile. On case pages
  it becomes a compact home/theme/language/GitHub bar (`src/app/Header.tsx`).
- **Language and theme** — the whole UI and all project content are in Russian and
  English (toggle in the header); dark is the default theme, with a light
  alternative. Both persist in `localStorage` and are applied before the first
  paint, so a saved light theme does not flash dark.

## Tech stack

| Layer | Choice |
|---|---|
| Build | Vite |
| Language | TypeScript |
| UI | React 19, React Router |
| Styles | Tailwind CSS v4 (tokens via `@theme` in CSS) |
| 3D | three.js, `@react-three/fiber` |
| Animation | CSS for the hero; three.js `useFrame` inside the canvas |
| State | Zustand |
| Icons | lucide-react |
| Quality | ESLint (+ `jsx-a11y`), Prettier, Vitest, jest-dom |
| Hosting | GitHub Pages (static, no backend) |

## Running it locally

Requires Node.js ≥ 22.6 and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev            # dev server
pnpm build          # production build, base path "/" (fails on type errors)
pnpm build:pages    # production build, base path "/portfolio/" — for GitHub Pages
pnpm preview        # preview the "/" build locally
pnpm preview:pages  # preview the GitHub Pages build locally, at /portfolio/
pnpm typecheck      # tsc -b --noEmit
pnpm lint           # eslint --max-warnings=0
pnpm test           # vitest run
```

Before I call a change done, I run `pnpm typecheck && pnpm lint && pnpm test && pnpm build`.

## Project structure

```
src/
  app/                    # router, layout, header/footer, UI store, global styles
  pages/                  # Home, ProjectPage (/work/:slug), Resume, NotFound
  sections/               # homepage sections: Hero, Experience, Contact, Work
  components/             # shared UI: Button, Tag, Section, ExperienceItem, ...
  scene/                  # everything that imports three.js — isolated on purpose
    Backdrop.tsx           # entry point, lazy-loaded so three.js never hits the main chunk
    layers/                # parallax point-grid layers
    hooks/                 # pointer parallax, reduced-motion, viewport detection
    config.ts              # every magic number of the scene in one place
  data/
    projects.ts            # curated project list
    stack.ts               # technology reference used by project cards and tags
    profile.ts             # name, role, summary, commercial experience
    experience.ts          # jobs, independent development, education
    site.ts, contact.ts    # site-wide metadata and contact details
  lib/                    # framework-free utilities (i18n, storage, github, ...)
  types/
public/                   # covers, galleries, OG images, favicon, 404.html
scripts/                  # sitemap/robots + static case/resume pages
```

`three` is only ever imported inside `src/scene/`; the rest of the app talks to it
through a single lazily-loaded `<Backdrop />` component. If three.js ever lands in
the main chunk, I treat that as a bug. The case page and resume routes are
code-split so the homepage keeps its initial JavaScript under budget.

## Design direction

I went for **engineering telemetry**, not neon cyberpunk: cold metal surfaces, thin
precise lines, a single accent color (`--color-signal`) used sparingly for anything
interactive, generous whitespace. No glitch effects, scanlines, or purple-blue
gradient fills. Colors are tokens defined in `global.css`; hex values are never
hard-coded in JSX.

The 3D background is three depth layers of points forming a sparse grid,
parallaxing against the cursor and scroll, breathing slowly. It is meant to be seen
with peripheral vision and stay out of the way: `aria-hidden`,
`pointer-events: none`, never part of the focus order. The resume page does not
mount the scene at all.

## Performance & accessibility budgets

| Metric | Target |
|---|---|
| LCP (mobile, 4G) | < 2.5 s |
| Initial JS (gzip, excluding the 3D scene chunk) | < 120 kB |
| Scene chunk (gzip) | < 250 kB |
| CLS | < 0.05 |
| Lighthouse Performance (mobile) | ≥ 90 |
| Lighthouse Accessibility | 100 |

Current production build: ~118 kB gzip initial JS and ~238 kB gzip for the scene.
Covers and gallery screenshots ship as WebP with `srcSet`, real `width`/`height`
(no CLS) and lazy loading; the largest covers are 1600×1000.

Accessibility is checked every iteration rather than left for a final pass: real
focus outlines, semantic landmarks, full keyboard operability, a skip link, a
native `<dialog>` lightbox with a focus trap, and a manual **lite mode** (footer
toggle, persisted in `localStorage`) that fully unmounts the 3D scene.
`prefers-reduced-motion: reduce` renders a single static frame instead of animating. If an
effect doesn't fit the budget, I simplify the effect — I don't raise the threshold.

## Adding a project

Projects are curated by hand in `src/data/projects.ts`. Every visible string is a
`LocalizedText` (`{ ru, en }`), and a project's stack is a list of `TechId`s from
`src/data/stack.ts`, not free text.

### Covers and OG images

- The grid cover is a separate file at `public/covers/<slug>.webp`, 1600×1000.
  For each cover there is a 800×500 variant, and the `Image` entry lists both in
  `srcSet`.
- The social preview is a raster file at `public/og/<slug>.png`, 1200×630.
  Do not point `og:image` at an SVG: social networks will not render it.
- `ogImage` on the project is optional; when omitted, the cover is used.

### Gallery

1. Drop the screenshots into `public/gallery/<slug>/` — one folder per project,
   named after the project's `slug`.
2. For PNG screenshots wider than 1280 px, generate WebP variants named
   `<name>-640.webp`, `<name>-1280.webp` and `<name>-<original-width>.webp`.
   `galleryImage()` builds the `srcSet` automatically; the original PNG remains
   the fallback.
3. Describe each image with the `galleryImage()` helper from `src/lib/gallery.ts`:

   ```ts
   gallery: [
     galleryImage('my-project', 'shop.png', 1600, 1000, { ru: 'Страница магазина', en: 'Shop page' }),
   ]
   ```

   Width and height are the real pixel dimensions of the file — they reserve
   layout space and avoid layout shift (CLS).

## Localization

Every piece of user-facing text exists in both Russian and English from the start —
no "translate later." Static UI strings (nav labels, section titles, button text,
aria labels) live in one dictionary, `src/lib/i18n.ts`, read via `useT()`. Anything
specific to a project (title, tagline, highlights, case study text, image alt text)
is stored as `LocalizedText` directly in `src/data/projects.ts` and read via
`pick(locale, text)`. Profile, experience and education follow the same rule in
`src/data/profile.ts` and `src/data/experience.ts`.

The chosen locale persists in `localStorage` and also drives `<html lang>` and date
formatting (`src/lib/date.ts`). It is applied before React mounts via a small inline
script in `index.html`, so the first paint is already in the right language and
theme.

## Deployment

The site deploys to **GitHub Pages** as a project site via
`.github/workflows/deploy-pages.yml`: every push to `main` runs typecheck, lint,
tests, `pnpm build:pages`, and publishes `dist/`. The one manual step is enabling it
once in the repository: **Settings → Pages → Source → GitHub Actions**.

Because the site lives under a `/portfolio/` sub-path rather than a domain root:

- `vite.config.ts` sets `base` to `/portfolio/` only when `GITHUB_PAGES=true` (set by
  the workflow); locally it stays `/`.
- The router's `basename` mirrors `import.meta.env.BASE_URL` (`src/app/routes.tsx`),
  so links resolve correctly under the sub-path.
- Any image path referenced as a plain string in code (not an `import`) goes through
  `withBase()` (`src/lib/assetUrl.ts`) — Vite only rewrites paths inside `index.html`
  automatically, not string literals in `.tsx` files.
- `public/404.html` redirects unknown paths back to `index.html` (GitHub Pages has no
  server-side SPA fallback) using the
  [rafgraph/spa-github-pages](https://github.com/rafgraph/spa-github-pages) trick;
  `index.html` decodes it back before React Router reads the URL.

`pnpm build` (and `build:pages`) also regenerate `sitemap.xml` and `robots.txt` from
the curated project list, then run `scripts/generate-static-pages.mjs`. That script
creates a real `index.html` for every case and for the resume, with page-specific
title, description, canonical, Open Graph, Twitter tags and JSON-LD. Without it,
social crawlers that do not execute JavaScript would see the homepage metadata on
every case URL.

If the site later moves to its own domain, change `SITE_URL` in `src/data/site.ts`,
set `base` in `vite.config.ts` back to `/`, and update the duplicated tags in
`index.html`.

## Notes for contributors

This is a personal project, but if you're poking around or sending a fix, the full
project brief is in [`CLAUDE.MD`](./CLAUDE.MD): content model, design tokens, the 3D
scene spec, data model, iteration plan, and coding conventions. Please read it
before making non-trivial changes.
