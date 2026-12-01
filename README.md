# sofisokolova.github.io

Portfolio site of Sofiia Sokolova, full-stack developer in Tallinn: projects, skills, experience and contacts on one page.

**Live:** https://sofisokolova.github.io/

![The first screen of the site](docs/screenshot.png)

## How it's built

- **React 19 + TypeScript**, bundled with **Vite 8**.
- **Prerendered:** at build time the page is rendered to static HTML (`src/entry-server.tsx`, `scripts/prerender.mjs`), and React hydrates it in the browser. The content shows up before any JavaScript runs, and link previews and search engines see the full page.
- **CSS Modules** with design tokens in CSS custom properties. Light and dark themes come from `light-dark()`; the toggle remembers the choice, and a small inline script applies it before the first paint.
- **Self-hosted fonts** (Inter and Space Grotesk via Fontsource): no requests to third-party font servers.
- **Accessible:** semantic landmarks and headings, a skip link, visible focus, 44 px touch targets, `prefers-reduced-motion`. The before/after image in the benchmark card is a native range input, so it works with a mouse, touch and the keyboard.
- The geometric pattern is plain CSS shapes generated from data (`src/patterns.ts`).
- All the text lives in `src/content.ts`.

## Scripts

```bash
npm install
npm run dev       # dev server
npm run build     # type-check, build and prerender into dist/
npm run preview   # serve dist/
npm test          # checks the prerendered markup
npm run lint
```

Requires Node.js 22 or newer.

## Deploy

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): lint, tests, build, then GitHub Pages. In the repository settings, **Pages → Build and deployment → Source** must be **GitHub Actions**.

## License

© 2026 Sofiia Sokolova. All rights reserved. The code is public so it can be read as a portfolio project; please ask before reusing any of it.
