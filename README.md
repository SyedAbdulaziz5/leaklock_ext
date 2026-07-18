# LeakLock — Landing Page

The marketing site for [LeakLock](../README.md), a local-first Chrome extension
that catches credentials before you paste them into ChatGPT, Slack, or GitHub.

Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4,
shadcn/ui, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/                   Routes, metadata, sitemap/robots, generated icon + OG image
  components/
    layout/              Navbar, Footer, Logo
    sections/            One file per landing page section
    playground/          Interactive "copy fake secret → paste → detect" demo
    shared/               Reusable primitives (Container, SectionHeading, BrowserFrame, DetectionModal, CodePanel)
    icons/                Small inline SVG icons not covered by lucide-react
    ui/                   shadcn/ui primitives
  lib/                    Static content (secrets, FAQ, comparison table, playground scenarios) + the client-side detection engine
```

## The playground

`src/lib/detect-secrets.ts` re-implements a small, bounded subset of the
extension's real pattern registry (`src/patterns.js` in the extension) so the
demo on `#playground` can detect secrets — including ones you paste yourself —
entirely in the browser tab, with no network call.

## Before deploying

- `metadataBase` in `src/app/layout.tsx` and the URLs in `src/app/sitemap.ts` /
  `src/app/robots.ts` use a placeholder domain (`https://leaklock.dev`) — update
  them to the real domain.
- `siteConfig.github` and `siteConfig.chromeStore` in `src/lib/site-config.ts`
  are placeholder URLs — point them at the real repository and Chrome Web
  Store listing once published.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build (also type-checks)
- `npm run lint` — ESLint
