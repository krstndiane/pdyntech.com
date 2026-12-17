# Codex: pages and UI (`feat/pages`)

You're building the pages and UI components for pdyntech.com, the site for PDYN Technologies (Padayon Tech).

## Before you start

1. Read `AGENTS.md` in full.
2. Read `docs/BRAND.md` in full, especially §5 Components and §6 Pages.
3. **Open `docs/reference/PDYN-Tech-Website-Mockups.pdf`.** It has 6 pages: Home, Projects, Recognition, About, Contact, and Mobile. This is the visual spec. Match its layout, spacing, hierarchy, and copy. Where this brief and the mockup disagree, follow the mockup and say so in the PR. The one exception is the lead's contrast fix: text on orange buttons is ink, not white.
4. Look at `docs/reference/pdyn-lockup-on-gradient.png` for the hero lockup.

Work only on branch `feat/pages`. You own `app/**` pages/layouts and `components/**` **except** `components/motion/`. You don't own `app/api/**`, `lib/server/**`, `content/**`, `docs/**`, `public/brand/**`, or the theme files.

## Data, tokens, assets (import, don't hardcode)

- **Copy:** `pages.*` from `@/content/site` holds every eyebrow, headline (`{ lead, accent }`), sub, and button label from the mockups. Use `site` for name, email, location, web, founder, team, nav, cta, and footer.
- **Projects:** `projects`, `featuredProject`, `recognition`, and `recognitionExtras` from `@/content/projects`. Each project has `icon: "sun" | "route" | "chat" | "sailboat"` and Sailo has `badge`.
- **Tokens:** see the list in AGENTS.md (`bg-hero`, `bg-glow`, `rounded-button`, `shadow-featured`, `text-on-accent`, `tracking-eyebrow`, …). No raw hex values.
- **Logo:** `/brand/pdyn-mark.svg` (white rounded tile with the ink arrow) and `/brand/pdyn-wordmark-white.png`. You can also set "PDYN" in `font-display` 800 and "TECHNOLOGIES" in letter-spaced small type if that renders crisper. Compare against the lockup reference.
- **Metadata:** each page uses `export const metadata = pageMetadata({ title, description?, path })` from `@/lib/server/seo`. Keep `export const metadata = rootMetadata` in `app/layout.tsx`.
- **Motion** from `@/components/motion` (stubs for now; Claude replaces their internals; never edit them):
  - `<IntroScreen />` stays the first child of the Home page.
  - `<ProjectShowcase projects={projects} />` goes on `/projects`, **below** the 2x2 grid.
  - `<Reveal delay?>` wraps sections and cards that should fade up on scroll. Stagger cards with `delay` (e.g. 0/80/160/240).

## Shared primitives (`components/`): first PR

- **`Eyebrow`:** a 40px × 2px `bg-accent` rule, a gap, then mono uppercase `text-sm tracking-eyebrow text-fg`. The About side blocks use a variant with the rule after the label (`MISSION ——`).
- **`Headline`:** takes `{ lead, accent }`. `font-display`, heavy (800), tight leading (~1.0), slight negative tracking, at most 2 lines on desktop. `accent` renders `text-accent`. Scale it fluidly from ~2.25rem on mobile to ~4.5rem on desktop.
- **`Button`:** `primary` is `bg-accent text-on-accent rounded-button` with hover `bg-accent-hover`. `secondary` is transparent with a 1px white border, white text, and `rounded-button`. Both render a `next/link`; external links get `target="_blank" rel="noopener noreferrer"` and a trailing `→` or `↗` where the mockup shows one.
- **`Card`:** `bg-surface border border-line rounded-card`. The `featured` variant uses `shadow-featured` (orange border plus a soft inner glow). Hover lifts slightly with `-translate-y-0.5`, a lighter border, and `ease-pdyn`, all disabled under `motion-reduce`.
- **`ProjectIcon`:** thin line icons (`sun`, `route`, `chat`, `sailboat`), white, ~1.5px stroke, square caps, inline SVG. A dependency isn't needed, but `lucide-react` is fine if it matches.
- **`LogoMark` / `LogoLockup`:** the nav size (small tile plus "PDYN") and the hero size (large tile with `shadow-lift`, "PDYN", and "TECHNOLOGIES" tracked out).
- **`Container`:** `max-w-6xl mx-auto px-6`.

## Nav (`components/site-nav.tsx`, mounted in `app/layout.tsx`)

Mockups pp. 1–5:
- Logo mark and "PDYN" on the left. The `site.nav` links sit on the right, with the orange pill **"Get in touch"** button last (`rounded-full`, `bg-accent`, `text-on-accent`).
- The active link is `text-accent`. Use `usePathname` in a small client component and keep the rest server-rendered.
- It has a thin `border-line` bottom and sits sticky over a `bg-bg/80 backdrop-blur` background.
- **Mobile (p. 6):** logo plus a hamburger. The hamburger opens a full-height panel with the links and CTA. It needs `aria-expanded` and `aria-controls`, closes on Escape and on route change, traps focus while open, and locks body scroll.

## Footer (`components/site-footer.tsx`)

Mockup p. 5, bottom:
- Left: a small mark, then "PDYN" in display weight, then "TECHNOLOGIES" tracked mono.
- Right: **"Padayon."** in `font-display` bold, then "Keep going." in sans (`site.footer.right.strong` / `.rest`).
- A thin `border-line` top. The two sides stack on mobile.

## Pages

The hero on every page uses `.bg-hero`: an orange bloom upper-right and a faint silver glint top-left. Text stays on the dark left side.

### `/`: Home (pp. 1 and 6)
- Two columns on desktop:
  - **Left:** the eyebrow `PADAYON TECH`, a headline in 2 lines ("Making bad situations / into **profitable solutions.**"), the sub, then the buttons **Explore projects** (primary → `/projects`) and **See Sailo demo** (secondary → sailo.pdyntech.com, external).
  - **Right:** the large `LogoLockup` centered over the orange bloom, with an optional `animate-breathe` glow behind it.
- A scroll chevron sits bottom-center, links to the next section, and is decorative for screen readers.
- **Mobile:** the same content stacked (text, buttons, lockup, chevron).
- Below the hero, the mockups show nothing. Propose a compact section (a "Featured: Sailo 3rd Place" strip and a link to `/projects`) and **ask Dia** before building more than that.

### `/projects` (p. 2)
- Eyebrow `PROJECTS`, the headline "Four products, one / **way forward.**", and the sub in **mono**, as the mockup shows.
- A **2x2 grid** (1 column on mobile) in this order: Sinag, Segue, imy, Sailo.
  - Each card has the icon top-left, then a mono category, the name, the summary, and the mono URL as a link.
  - **Sailo** uses the `featured` card and the badge "3rd Place · VELO × NOIR Finals" as a small bordered mono chip, bottom-right.
- Then the `<ProjectShowcase projects={projects} />` section.

### `/recognition` (p. 3)
- Eyebrow `RECOGNITION` and the headline "Sailo takes / **3rd Place.**"
- Under the headline:
  - the event line (`featuredProject.award.event`)
  - a mono stats row ("3rd of 15 finalists", "100+ participants"); split `award.detail` on ", "
  - the Sailo summary
  - a primary **View Sailo demo →** button with `sailo.pdyntech.com` in mono beside it
- A **sailboat line-art watermark** on the right over the glow: large, thin white strokes, low opacity, `aria-hidden`.
  - Use `/brand/sailboat.svg` if it exists. Otherwise draw a simple placeholder inline SVG in its own component so Gemini's art can be swapped in.
- An **"ALSO" strip**: a bordered mono box starting with `ALSO`, then one entry per item in `recognitionExtras`, formatted like the mockup ("1st Runner-Up · USAII Global Hackathon 2026 · Undergraduate").
  - Include TulongAI and convex (OpenAI Build Week, team).
  - Some entries have no `placement`; skip that segment and don't invent one.
  - Label team projects. TulongAI has a `url`, so link it.
  - On mobile, stack the entries.

### `/about` (p. 4)
- Eyebrow `ABOUT`, the headline "Built on one word: / **Padayon.**", and the sub "Padayon means keep going."
- **Left:** the founder card, with the large PDYN mark tile on the left of the card. To its right: `site.founder.name` (sans, large), the role in mono caps, then the descriptors joined with " · " and the affiliation in mono.
- **Right:** the blocks from `pages.about.blocks` (MISSION, STUDENT-LED), then TEAM with `site.team` names joined by " · ". Labels are mono caps with an orange trailing rule; bodies are mono.
- On mobile, stack the two columns.

### `/contact` (p. 5)
- Eyebrow `CONTACT`, the headline "Let's build the / **next solution.**", and the sub.
- **Left:** an info list. Each row has an icon in a small bordered square tile, then a mono caps label, then a mono value:
  - EMAIL: a `mailto:` link
  - LOCATION
  - WEB: `site.web`
- **Right:** a bordered card holding the form: Name, Email, Message (textarea), and a full-width orange **Send message** button.
  - Inputs are dark (`bg-surface`, `border-line`, `rounded-input`) with an orange focus ring.
  - Follow `@/lib/contact-contract` exactly. POST JSON to `CONTACT_ENDPOINT` and set `maxLength`s from `CONTACT_LIMITS`.
  - Add a hidden honeypot input named `company` (visually hidden, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden`).
  - The form has idle, submitting, success (`pages.contact.success`), and error states. Show `fieldErrors` under each field and `error` above the button. Announce status via `aria-live`.
  - The mockup shows placeholders. Also give each field a real `<label>` (visually hidden is OK).
  - `/api/contact` doesn't exist until Grok merges `feat/backend`, so a 404 in local dev is expected.

## Quality bar

- Match the mockups at 1440px and the mobile page at 390px. Also check 360px and 768px.
- Use semantic HTML and one `h1` per page. Keep visible focus states and AA contrast, so text on orange is ink.
- Server components by default. Use `"use client"` only for the nav toggle and active link, and for the form.
- Don't add a UI library.

## Suggested PR sequence

1. Primitives, nav, and footer (layout wiring).
2. Home.
3. Projects.
4. Recognition.
5. About.
6. Contact form.

Before every push, run `pnpm lint && pnpm typecheck && pnpm build`. Never push to `main`. Rebase on `main` after each merge. When you're unsure, ask Dia.
