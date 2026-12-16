<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Site overview

farukgurbuz.com is a minimalist, Apple-style personal site: one long home page that tells a story as you scroll, plus a publications list. Everything is a server component — there is no client JavaScript of our own.

## Routes

- `/` (`src/app/page.tsx`) — the story, in order: pinned hero → statement that lights up line by line → portrait → "A career, downstream." (dark) → Research (3 latest journal papers) → Contact.
- `/publications` (`src/app/publications/page.tsx`) — full publication list.
- `/lab` and `/cv` no longer exist; `next.config.ts` redirects them (`/lab` → `/`, `/cv` → the CV PDF). The hydrology lab was removed for good — don't bring it back without an explicit request.

## Content

- `src/content/cv.ts` — `timeline` (titled entries become the career chapters on the home page), `skillGroups`, `languages`, `contact`.
- `src/content/publications.ts` — publication groups; the home page shows the first 3 entries of the `JOURNAL` group.
- Content is stored bilingual (`{ en, tr }`) but only English is rendered, via `en()` from `src/content/types.ts`. There is no language switch or dark-mode toggle right now.
- CV: the source is `cv/main.tex` (pdfLaTeX, from an Overleaf academic CV template, CC BY 4.0). On every push to `main` that touches `cv/`, `.github/workflows/cv.yml` compiles it and commits the result as `public/farukgurbuz_CV.pdf` — don't edit that PDF by hand.
- Portrait: `public/images/faruk.jpg`.

## Design system

- Tailwind CSS v4, tokens in `src/app/globals.css` (`@theme`): `ink` #1d1d1f, `mute` #6e6e73, `mist` #86868b, `paper` #f5f5f7, `link` #0066cc, `action` #0071e3.
- Type: system SF Pro on Apple devices, Inter (`next/font`) elsewhere. Big tight headlines (`tracking-[-0.04em]`), generous whitespace, sections alternate white / black / `paper`.
- Scroll animations are pure CSS scroll-driven animations (`animation-timeline`) behind `@supports` and `prefers-reduced-motion`. Utility classes: `.hero-out`, `.reveal`, `.light-up`, `.unclip`. Unsupported browsers just see static content — keep it that way rather than adding a JS animation library.
- No component library: shadcn, Radix, lucide and friends were removed. Keep it to plain Tailwind in the page files until something is genuinely reused.
