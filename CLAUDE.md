# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Astro dev server
- `npm run build` — production build to `dist/` (Cloudflare Workers)
- `npm run build:aws` — standalone Node/AWS production build to `dist/` (`DEPLOY_TARGET=aws`)
- `npm run start:aws` — run the standalone Node/AWS server (`node dist/server/entry.mjs`)
- `npm run preview` — serve the built Cloudflare site

- `npm run db:local` / `npm run db:remote` — apply `migrations/` (`0001`–`0020`) to the local or production D1 database
- `npm run deploy` — build and `wrangler deploy` to Cloudflare Workers
- `npm run check:verify` — self-check for the Factsheet/PUL document rules and portal rules

Requires Node >=22.12. No test runner or linter. Default deploy target is Cloudflare Workers (`@astrojs/cloudflare`): public pages are prerendered; `/offers`, `/gallery/photos.json`, `/gallery/img/[id]`, and `/portal` render on demand and use the D1 (`DB`) and KV (`FILES`) bindings from `wrangler.jsonc` via `src/lib/platform.ts`. For AWS / Node deployments (`npm run build:aws`), `astro.config.mjs` switches to `@astrojs/node` (`standalone`) and aliases `cloudflare:workers` to `src/lib/cf-node-shim.ts`, using Node `node:sqlite` (auto-applying `migrations/*.sql`) and Amazon S3 (SigV4 when `S3_BUCKET` is set) or local/EFS disk (`DATA_DIR`). Secrets: `.env`/`.dev.vars` locally, `wrangler secret put` on Cloudflare, or `process.env` on AWS (`PORTAL_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`). Set `SITE_URL` at build time once the domain is live.

Portal sign-in is Google OAuth (`src/lib/auth.ts`, routes in `src/pages/portal/auth/`), limited to verified `@karunya.edu.in` accounts that are also rows in the D1/SQLite `members` table (or `/portal/join` EoI when a membership drive is open). `src/middleware.ts` enforces same-origin `POST` requests and loads the member on every `/portal` request; `role` (`member`, `admin`, `outgoing`, `hr`, `cma`, `incoming`, `faculty`, `president`, `pr`, `finance`, `super`) gates `/portal/<portfolio>`. Pure rules live in `src/lib/members.ts` so `npm run check:verify` can test them without Cloudflare.

Document checks (`src/lib/verify.ts`) run in the student's browser, because the free Workers plan allows 10 ms CPU per request and PDF parsing needs more; the server only checks file type, size, duplicates and deadlines. Never import `verify.ts` from server code (it would pull the PDF reader into the Worker bundle).

Free-plan guard (`src/lib/db.ts`): KV allows 1 GB and 1,000 writes a day, so uploads pause at 900 MB stored or 300 applications a day, and files are capped at 2 MB. Admin's workflow per offer is review → Select → download the Excel (CSV) sheet → delete the offer, which removes its documents and frees space. Offer deadlines are a date and time in India time; applications are still accepted for `graceHours` (2) after it (`closesAt` in `members.ts`), and Admin can close an offer early or reopen it with a new deadline.

## Architecture

Static Astro 7 site for IAESTE LC Karunya (no framework islands). Pages in `src/pages/` (`programs/[slug].astro` is the dynamic program page), all wrapped by `src/layouts/Layout.astro`, which also enables Astro's `ClientRouter` (view transitions) and hover prefetching.

**Content lives in `src/data/*.ts`** (`site.ts` for org info/nav/CTA, plus `programs`, `people`, `gallery`, `news`, `stats`). Edit data there rather than in pages. Values marked `PLACEHOLDER` (Events/Culture gallery photos) await committee confirmation. To add a gallery photo: put the image in `src/assets/`, import it in `gallery.ts`, add an entry; the first photo per category is that category's cover.

**Motion layer (`src/motion/`)** is GSAP (ScrollTrigger + SplitText), booted once from `index.ts` on `astro:page-load` and reverted on `astro:before-swap` so it survives view-transition navigation. It uses `gsap.matchMedia` with `motion` / `desktop` / `finePointer` conditions (`tokens.ts`): reduced-motion users get a static, fully readable page, and desktop-only effects (parallax, split story) are gated. An inline script in `Layout.astro` hides animatable content pre-paint only when motion is allowed, with a failsafe reveal if JS never boots — keep this in sync when changing reveal behavior.

Styling is a single `src/styles/global.css`; fonts come from `@fontsource-variable` packages.

## Repo notes

- `.cursor/rules/graphify.mdc` references a `graphify` knowledge-graph CLI (`graphify-out/`); it is a Cursor convention, not required here.
- `dist/`, `.astro/`, and `graphify-out/` are generated.
