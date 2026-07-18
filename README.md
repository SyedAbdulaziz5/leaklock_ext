# LeakLock — Landing Page

The marketing site for [LeakLock](https://github.com/SyedAbdulaziz5/leaklock_ext), a local-first Chrome extension that catches credentials before you paste them into ChatGPT, Slack, or GitHub.

**Live:** [https://leaklock-ext.vercel.app](https://leaklock-ext.vercel.app)

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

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

## Config

`src/lib/site-config.ts` holds the production URL, GitHub repo, and optional
Chrome Web Store URL. Set `chromeStore` once the extension is published;
until then install CTAs point at GitHub (“Get the extension” / load unpacked).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build (also type-checks)
- `npm run lint` — ESLint
