# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

This is the source for farukgurbuz.com. It was modernized from a Vite + React + Tailwind site to **Next.js (App Router, TypeScript, Tailwind CSS, `src/` layout)**.

- **`src/app/`** — App Router; pages and the root layout live under `[lang]/` (English and Turkish), plus `globals.css` and metadata routes. `src/proxy.ts` picks the language.
- **`src/content/`** — site content as typed data.
- **`public/`** — static assets.

Important: this project was scaffolded with a recent/pre-release Next.js version (currently 16.x on Turbopack) that has breaking changes vs. older Next.js conventions in training data. Per `AGENTS.md` at the repo root: **check `node_modules/next/dist/docs/` for the current API/conventions before writing Next.js code**, and heed any deprecation notices.

## Commands

```
npm run dev      # start dev server (Turbopack)
npm run build    # production build — must pass with no errors before committing
npm run start    # run the production build
npm run lint     # eslint
```

There is no test suite configured yet.

## Notes

- The pre-migration Vite repository that used to be preserved under `_old_archive/` has been removed — all content has been migrated into `src/`. It's still recoverable from git history if ever needed.
- The repo's remote is `gurbuzf/farukgurbuz.com` on GitHub, `main` branch (a `gh-pages` branch also exists from the old deploy setup — check whether it's still needed once the new hosting/deploy approach is decided).

- **SEO**: Google Search Console ownership is already verified outside the codebase (no meta tag needed); other consoles' codes would go in `metadata.verification` in `src/app/[lang]/layout.tsx`.

## Content status

See `AGENTS.md` for the site structure, content files and design system (redesigned Dec 2026 as a minimalist scroll-story site; the hydrology lab, interactive CV page and travels/notes/projects content were removed).

- **Skills (`src/content/cv.ts`)**: skill entries are name-only (`{ label }`). Don't reintroduce a proficiency `level` field or legend without an explicit request.
