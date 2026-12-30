# AGENTS.md — rules every agent follows

pdyntech.com is the site for **PDYN Technologies** (aka Padayon Tech; "Padayon" = keep going).
Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · pnpm · deployed on Vercel.

Read this whole file before you write code. Then read **`docs/BRAND.md`** (brand and UI plan). Visual references are in `docs/reference/`. The mockups are `docs/reference/PDYN-Tech-Website-Mockups.pdf`. Dia's later notes in `docs/reference/dia-notes-2026-12-18/` override the mockups where they differ.

**The main page is one scrolling landing page** at `/`, with sections `#top`, `#projects`, `#about`, `#contact`. The old routes (`/projects`, …) redirect to those anchors, and `/recognition` goes to `#projects` (`next.config.ts`). Each project also has a page at `/projects/<slug>`, and the full story is at `/story`.

## Who owns what

| Area | Owner | Branch |
| --- | --- | --- |
| `app/**` pages and layouts (`page.tsx`, `layout.tsx`, `loading.tsx`, `not-found.tsx`, …) | **Codex** | `feat/pages`, `feat/landing` |
| `components/**` **except** `components/motion/` (includes page scroll choreography in `components/scroll/`) | **Codex** | `feat/pages`, `feat/landing` |
| `app/api/**`, `lib/server/**`, `.github/workflows/**`, `.env.example` | **Grok** | `feat/backend` |
| `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.*`, `app/icon.*`, `app/apple-icon.*`, `app/manifest.ts` | **Grok** | `feat/backend` |
| `components/motion/**`, `public/showcase/**` | **Claude** | `feat/motion` |
| `public/brand/**` | **Gemini** (outside Orca, files delivered by Dia). The lead seeded the PDYN mark and wordmark. | `feat/brand` |
| `docs/**`, `content/**`, theme tokens (`app/theme.css`, `app/globals.css`, `app/fonts.ts`), `lib/contact-contract.ts`, root config (`package.json` scripts, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`), `AGENTS.md` | **Lead** only | `main` (via lead) |

Everyone may **read** everything. You only **write** inside your own rows.
If the work you need is in someone else's folder, stop and ask Dia. Don't make the edit yourself.

## Shared contracts (lead-owned, stable)

These exist so nobody has to edit another agent's files. Import them; don't change them.

- **Content:** `@/content/projects` (`projects`, `featuredProject`, `recognition`, `recognitionExtras`) and `@/content/site` (`site`, plus `pages`: per-page eyebrow, headline `{ lead, accent }`, subs, and CTA labels, exactly as in the mockups). Never hardcode copy, emails, names, or URLs that live here.
- **Theme:** Tailwind utilities from `app/theme.css`:
  - Colors: `bg`, `void`, `surface`, `surface-2`, `line`, `line-strong`, `fg`, `muted`, `subtle`, `accent`, `accent-hover`, `accent-soft`, `on-accent`, `silver` (as `bg-*`, `text-*`, `border-*`).
  - Radius: `rounded-input` (6px), `rounded-button` (8px), `rounded-card` (12px), `rounded-panel` (24px), `rounded-mark` (21%, logo/icon tiles).
  - Shadows: `shadow-lift`, `shadow-glow`, `shadow-featured` (Sailo card).
  - Other: `tracking-eyebrow`, `ease-pdyn`, `animate-breathe` (slow glow pulse, off under reduced motion), and `font-display` / `font-sans` / `font-mono`.
  - Background utilities: `.bg-hero` (the signature gradient: orange bloom upper-right, silver glint top-left) and `.bg-glow` (a single radial blob).
  - Raw CSS vars are `--pdyn-*`. Don't add hex colors in components. If you need a token that doesn't exist, ask.
- **Motion API:** `@/components/motion` exports:
  - `<IntroScreen />`: no props, the first child of the page.
  - `<ProjectShowcase projects={Project[]} />`: inside the pinned stage of `#projects`.
  - `<Reveal delay? className?>…</Reveal>`: fade-up on scroll, wrapping sections and cards.
  Claude may change what they render but not their names or props. Codex mounts them and never edits their internals.
  - `<LivingBackground />`: the moving color field, mounted once in `app/layout.tsx`. It is a fixed canvas at `z -10`, so don't put an opaque background on `body` or on page sections. It darkens itself behind text. `.bg-hero` is now only the fallback without WebGL.
  - `<SoundToggle />`: the nav's mute button. It also starts the site-wide sounds (`components/motion/sound.ts`), which cover every link and button, so components don't add their own.
  - Links inside the site use `next/link` (or `<Button>`, which does it for you). A plain `<a href="/…">` reloads the page, which cuts the sound.
  - PDYN logos come from `components/logo.tsx`, which adds the halo and light sweep. Don't place the PNGs directly.
- **DOM hooks between the page and the motion layer** (attributes, no props):
  - `data-pdyn-scroll-stage` goes on the tall wrapper around the showcase's sticky viewport (Codex). `ProjectShowcase` finds its closest ancestor with this attribute and maps the wrapper's scroll progress (0 to 1) to the project in front (Claude). With no stage, it keeps its timed auto-advance.
  - `data-pdyn-hero-mark` goes on the hero's PDYN mark image (Codex). `IntroScreen` may land its final frame on that element's rect (Claude).
  - `data-pdyn-intro="done"` is set on `<html>` by `IntroScreen` when the intro ends or is skipped, and right away for returning visitors and reduced motion (Claude). The hero entrance waits for it (Codex).
- **Brand assets: show Dia's original logos and don't redraw or retype them.**
  - PDYN mark: `/brand/pdyn-mark.png` (original tile).
  - Wordmarks: `/brand/pdyn-wordmark-white.png` ("PDYN / TECHNOLOGIES") and `/brand/pdyn-wordmark-pdyn-white.png` ("PDYN" only, for the nav). Both are keyed straight out of the original lockup, white on transparent.
  - Product logos: `project.logo` (`/brand/<slug>-logo-512.png`) is each product's own app logo. Use it on cards and in the showcase.
  - `pdyn-mark.svg` / `pdyn-arrow.svg` are geometry for the intro animation only. The `*-mark.svg` family marks and `sailboat.svg` came from the Gemini brief. Neither is on the site right now.
- **SEO API:** `@/lib/server/seo` exports `rootMetadata` (used in `app/layout.tsx`) and `pageMetadata({ title, description?, path })` (used by every page's `export const metadata`). Grok may change what they return but not their signatures.
- **Contact API:** `@/lib/contact-contract` defines `CONTACT_ENDPOINT`, `CONTACT_LIMITS`, `ContactRequest`, `ContactResponse`. The form (Codex) and the route (Grok) both follow it exactly.

## Workflow

1. **Never push to `main`.** Work on your own branch and open a PR into `main`.
2. **Keep PRs small:** one concern per PR, ideally under ~400 changed lines. Several small PRs beat one big one.
3. Before every push, all three must pass locally:
   ```sh
   pnpm lint && pnpm typecheck && pnpm build
   ```
4. **After any PR merges into `main`,** pull it into your branch before you continue: `git fetch origin && git rebase origin/main` (or merge). Re-run the checks.
5. **Dependencies:** you may add packages your folder needs (`pnpm add …`). Say so in the PR description. Never hand-merge `pnpm-lock.yaml`. On conflict, take `main`'s lockfile and re-run `pnpm install`.
6. **Ask instead of guessing.** If copy, a design detail, ownership, or a contract is unclear, stop and ask Dia. Don't invent facts about PDYN, its people, or its awards.
7. No secrets in git. Env vars go in `.env.local` (ignored) and get documented in `.env.example`.
8. Commit messages: conventional style (`feat(pages): …`, `fix(api): …`, `chore(ci): …`).

## Design system (summary of docs/BRAND.md)

- **Color:** near-black ground (`bg`, #0A0A0A), white text, muted sub-copy (`muted`), and thin borders (`line`, white at 10%). Orange (`accent`, #F26A0F) is the only accent. Use it on **one or two things per screen**: the headline payoff phrase and the primary button. It also marks the active nav item, the eyebrow rule, and the featured Sailo card.
- **Glows:** soft, large, and off-center (upper right), never a hard block. Use `.bg-hero` or `.bg-glow`, optionally with `animate-breathe`.
- **Type:** headlines in `font-display` (Unbounded, heavy, wide), at most two lines, with the last phrase in `text-accent`. Body in `font-sans` (Inter), 16–18px, `text-muted`. Labels, eyebrows, category tags, URLs, and stats in `font-mono`, uppercase, wide tracking.
- **Eyebrow:** a 40px × 2px orange rule, a gap, then a `tracking-eyebrow` mono label, e.g. `—— PROJECTS`.
- **Buttons:** primary is solid `bg-accent` with **`text-on-accent` (ink)**, `rounded-button`. Secondary is a 1px white outline. Never put white text on orange; it fails contrast.
- **Cards:** `bg-surface`, `border-line`, `rounded-card`. The product's own logo sits top-left (`project.logo`, ~44px, `rounded-mark`), followed by the mono category, the name, a one-line description, and the mono URL.
- **Voice:** plain, confident, short sentences, civic-minded. No buzzwords.
- Mobile-first. Respect `prefers-reduced-motion`.

## Next.js version note

This is Next.js 16. APIs differ from older versions you may know. Check `node_modules/next/dist/docs/` before using an API you're unsure of. `cacheComponents` and `partialPrefetching` are on in `next.config.ts`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
