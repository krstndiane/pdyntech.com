# Claude: motion (`feat/motion`)

You're building the motion layer for pdyntech.com: the intro screen, the 3D project showcase, and the scroll-reveal helper.

## Before you start

1. Read `AGENTS.md` in full.
2. Read `docs/BRAND.md`, especially §2 Logo and §7 Motion.
3. **Look at the references:**
   - `docs/reference/pdyn-arrow-only.mp4`: the intro concept, 6s. Two soft orange glows (top-left and bottom-right) sit on black, then a thin white line draws a short dip down-right and a long sweep up-right to an open arrowhead. **Yours must be much bolder** than this thin line.
   - `docs/reference/PDYN-Tech-Website-Mockups.pdf`: the Home page the intro reveals into.
   - `public/brand/pdyn-arrow.svg` and `pdyn-mark.svg`: the exact arrow geometry (viewBox 600 units, 48-unit stroke, mitred square-cut corners). Animate **these paths** so the intro lands on the real mark.
   - **Carousel reference (sybiome.com):** frames are in `docs/reference/showcase-reference-frames-1.jpg` and `-2.jpg`. The full 5.6s recording is on this machine at `~/Downloads/Screen Recording 2026-12-18 at 1.16.44_AM.mov`; it isn't committed because it's 43MB.
     - **What it shows:** website-screenshot cards float in 3D space over a soft radial vignette.
     - The center card is large, tilted (rotateX/rotateY/rotateZ a few degrees), and slightly skewed in perspective. The side cards are smaller, further back, and more sharply angled, peeking from the edges.
     - Cards drift and rotate continuously, so the whole field feels like it's slowly orbiting. Big headline text sits behind the cards.
     - On scroll, the field transitions into the next section.
     - Re-skin it black and orange: a dark vignette with an orange glow instead of grey, and the project cards instead of screenshots.

Work only on branch `feat/motion`. You own `components/motion/**` and nothing else. You may add a dependency (Framer Motion via `motion`, or GSAP); pick one, not both, and justify it in the PR.

## The contract (don't change names or props)

`components/motion/index.ts` already exports three stubs. Feat/pages mounts them:
- `<IntroScreen />`: no props, the first child of the Home page.
- `<ProjectShowcase projects={Project[]} />`: on `/projects` below the 2x2 grid. `Project` comes from `@/content/projects` (slug, name, category, summary, domain, url, icon, featured, badge, award).
- `<Reveal delay? className?>{children}</Reveal>`: fade-up on scroll.

Replace their internals. If you need a prop or export that isn't there, ask Dia. Don't edit pages or other components.

## (a) Intro screen

A full-screen overlay shown before Home, about **2.5–3s** total:

1. **Ground:** black (`--pdyn-void` / `--pdyn-bg`) with two or three soft orange radial glows drifting slightly (cf. the reference).
2. **Draw-in:** the **bold white PDYN arrow** draws itself in.
   - The short dip down-right comes first, then the long sweep up-right, then the arrowhead lands with a small settle.
   - Use stroke-dashoffset on the arrow paths.
   - The stroke is heavy, matching the mark's proportions, and **not** the thin line in the reference.
   - It carries a white glow (e.g. a layered drop-shadow / blur filter) and a soft dark shadow underneath.
3. **Snap:** the white rounded tile (`rounded-mark`, 21%) snaps in around the arrow, and the arrow becomes ink on white. This lands exactly on `pdyn-mark.svg`.
4. **Reveal:** the overlay fades or scales away and reveals Home. Ideally the mark travels toward the hero lockup position, but a clean fade is acceptable.

Behavior requirements:
- **Once per session:** use `sessionStorage` (`pdyn-intro-seen`).
- **No flash:** returning visitors in the same session must never see the overlay, and first-time visitors must never see Home flash before the overlay. Read `node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md` and use the pattern it recommends. A tiny inline script that sets a class on `<html>` before paint is fine, but it must live inside your component.
- **Skippable:** add a visible "Skip" button (mono, small, bottom-right) and let Escape, a click, or a tap anywhere skip it. Focus moves to the page `h1`/main afterward.
- **`prefers-reduced-motion`:** don't animate. Either skip the intro entirely or show the static mark for ≤600ms with a crossfade. Pick one and say which in the PR.
- **Accessibility:** set `aria-hidden` on the decorative parts and a polite announcement, or none. Lock scroll while visible and restore it after. Never trap the user.
- Don't block LCP. The Home content is server-rendered underneath; the overlay just covers it.

## (b) Project showcase: 3D carousel

A **3D carousel of tilted perspective cards** using the 4 projects from `content/projects.ts`. Re-skin the sybiome.com feel in black and orange. Each card's face should feel like a **preview of that product's website**: a dark browser-card look with the name, category, and summary. Ask Dia for real screenshots of sinag/segue/imy/sailo.pdyntech.com to use as card faces. Until then, render a styled card.

- **Layout:** the center card is large and faces forward. The side cards are smaller, pushed back in Z, and angled (`rotateY` ±25–40°), fading with depth. Use a CSS `perspective` container.
- **Drift:** the carousel slowly auto-drifts and rotates to the next project, pausing on hover or focus and while the page tab is hidden.
- **Controls:** drag or swipe (with momentum and snap), arrow keys, prev/next buttons, and dot indicators.
- **Card face:** `bg-surface`, `border-line`, and `rounded-card`. It shows the project icon (read `icon`; draw it simply or ask Codex's `ProjectIcon` to be shared through Dia), the mono category, the name in `font-display`, the summary, and the mono domain. Sailo (`featured`) gets `shadow-featured` and its `badge`.
- **Expand:** one card (the active one) can **expand into a full panel**. Clicking or pressing Enter on the center card morphs it into a large panel (shared-layout / FLIP) with the full details, a "Visit {domain} ↗" link (external), and Sailo's `award` if present. It closes via a close button, Escape, or clicking outside. Focus moves into the panel and returns to the card on close. While open it acts as `role="dialog" aria-modal`.
- **Theme:** dark with orange accents, plus a soft `.bg-glow` behind the center card.
- **Mobile:** fewer visible side cards, swipe-first, and a smaller tilt.
- **Reduced motion:** no auto-drift and no 3D tilt. Use a simple horizontal snap-scroll row, and the expand becomes an instant open.
- **Accessibility:** the carousel uses `aria-roledescription="carousel"` and its slides are labeled. Inactive slides are not tabbable, and the auto-advance stops on focus.

## (c) `Reveal`

Fade plus a ~16px rise when the element enters the viewport, played once. `delay` is in ms for staggering. Use IntersectionObserver or your library's `whileInView`. Under reduced motion, render the element visible immediately. The server-rendered HTML must be visible without JS, so don't ship `opacity:0` in SSR markup unless JS is confirmed to be running.

## Performance: 60fps on mid-range phones

- Animate only `transform` and `opacity`. No layout-thrashing properties, and no animating `filter: blur` on large areas every frame. Pre-blur the glows as static gradients and move them with transforms.
- Use `will-change` sparingly and remove it after the animation.
- Keep the intro code out of other routes' bundles. Lazy-load the carousel if it's heavy (`next/dynamic` inside your component is fine).
- Test with Chrome DevTools CPU 4× throttle and a mobile viewport, and attach a short Performance trace summary or screenshot to the PR.

## Suggested PR sequence

1. `Reveal` plus the library choice (small).
2. The intro screen.
3. The project showcase carousel.
4. The expand panel.

Before every push, run `pnpm lint && pnpm typecheck && pnpm build`. Never push to `main`. Rebase on `main` after each merge. When you're unsure, ask Dia.

## Update, 2026-12-18: one page, scroll-driven

Dia switched the site to a single scrolling page and wants motion driven by scroll. Codex (GPT-6.3-Astra) builds the page from `prompts/codex-landing.md`. Your components keep their names and props. Here is what changes:

1. **Showcase follows the scroll.** Codex wraps the showcase in a tall element with `data-pdyn-scroll-stage` and a sticky 100svh viewport inside it.
   - Find your closest ancestor with that attribute and read its progress: 0 when it pins, 1 when it unpins. Map that progress to `pos`, so scrolling moves Sinag, Segue, imy, then Sailo to the front. Between whole numbers the field sits mid-orbit.
   - Keep the shared camera sway and your exit hand-off.
   - Drop the timed auto-advance inside a stage. Keep it when there is no stage.
   - Arrow keys and the dots should scroll the page to the matching point in the stage, so scroll position stays the single source of truth.
2. **Card faces use the original product logos.** Use `project.logo` (`/brand/<slug>-logo-512.png`, each product's own app logo) where the line icon is now.
   - For website-preview faces, capture the four live sites at 1440×900 with headless Chrome. `docs/reference/pdyn-story-2026-sinag-segue-screens.png` shows how Sinag and Segue look.
   - Show Dia the captures before you commit them. If Dia approves, put them in `public/showcase/<slug>.jpg`; that folder is yours.
3. **The intro lands on the real mark.** If `[data-pdyn-hero-mark]` exists, end the intro on that element's rect, then crossfade your vector tile into the original `/brand/pdyn-mark.png` so the last frame matches the hero pixel for pixel. If it doesn't exist, keep the fade.
4. **Tell the page when the intro ends.** Codex waits for it to start the hero entrance. Set `data-pdyn-intro="done"` on `<html>` when the intro finishes or is skipped, and immediately for returning visitors and reduced motion.
