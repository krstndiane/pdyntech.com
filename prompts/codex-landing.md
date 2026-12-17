# pdyntech.com landing page: front-end brief (GPT-6.3-Astra in Codex)

> Launch with model `gpt-6.3-astra`, effort `high`, in a workspace on branch `feat/landing`.

You're building the one page that represents PDYN Technologies on the web. Dia Aviles founded PDYN (also called Padayon Tech) in Pasig City. *Padayon* is Visayan for "keep going." A visitor should scroll once, top to bottom, and leave knowing four things:
- what PDYN builds
- that the work wins
- who runs it
- how to reach them

The page is dark, orange-lit, and moves when you scroll. Motion follows the scroll and never fights it.

---

## 0. Read first, in this order

1. `AGENTS.md`: ownership, shared contracts, the check command.
2. `docs/BRAND.md`, especially §11. §11 holds Dia's latest decisions and overrides anything older.
3. `docs/reference/PDYN-Tech-Website-Mockups.pdf`: the look of each section. The six pages there become sections of one page.
4. `docs/reference/dia-notes-2026-12-18/`: Dia's four corrections.
   - `1-nav-glass-over-content.png`: Dia wants to see the page moving under the nav.
   - `2-hero-buttons-facebook.png`: the outlined hero button now opens the Facebook page.
   - `3-about-remove-team.png`: the TEAM block goes.
   - `4-vision-mission.png`: copy this layout for Vision & Mission, including the white diagonal band.
5. `docs/reference/showcase-reference-frames-1.jpg` and `-2.jpg`: the project showcase feel (sybiome.com). The full recording is at `~/Downloads/Screen Recording 2026-12-18 at 1.16.44_AM.mov`. Watch it before you touch §5.2.
6. `docs/reference/pdyn-lockup-on-gradient.png`: the original logo lockup. Your hero has to look like this.
7. `content/site.ts` and `content/projects.ts`. Every word on the page comes from these two files.

## 1. Where you start

- Create `feat/landing` from `origin/feat/pages`. That branch is PR #1, the five-page build. It already has `Eyebrow`, `Headline`, `Button`, `Card`, `Container`, the logo component, nav, footer, contact form, and sailboat watermark. Keep what matches this brief and change what doesn't. You're folding five pages into one.
- When PR #1 merges, rebase onto `origin/main`.
- `content/` changed on `main` after PR #1. `site.team` is gone, nav hrefs are now anchors, and About gained `studentLed` and `visionMission`. Projects gained `logo`. Merge `origin/main` first and fix what breaks.
- Claude has finished `IntroScreen`, `ProjectShowcase`, and `Reveal` on `feat/motion`. They reach `main` in separate PRs. `main` has stubs with the same API, so build against those. When you need the real components to tune timing, ask Dia to merge them.
- Grok's `feat/backend` serves `POST /api/contact`. Until it merges, a 404 from the form in local dev is expected.

## 2. Your lane

You write `app/**`, except `app/api/**` and the metadata files AGENTS.md gives Grok. You also write `components/**`, except `components/motion/**`. Put page-level scroll code in `components/scroll/`.

Read `content/`, `docs/`, `public/brand/`, and the theme files, but don't edit them. If you need a token, a copy change, or an asset, ask Dia.

## 3. Decisions already made

- **One page at `/`.** Delete `app/projects`, `app/recognition`, `app/about`, and `app/contact`. `next.config.ts` already sends those URLs to `/#projects` and the rest with a 308.
- **Section order and ids:** `#top` (hero), `#projects`, `#recognition`, `#about`, `#contact`, then the footer.
- **Original logos only.**
  - PDYN tile: `/brand/pdyn-mark.png`.
  - Wordmarks: `/brand/pdyn-wordmark-white.png` (PDYN over TECHNOLOGIES) and `/brand/pdyn-wordmark-pdyn-white.png` (PDYN alone, for the nav). Both are keyed from the original lockup.
  - Product logos: `project.logo`, each product's own app logo.
  - Don't type "PDYN" in a font. Don't draw the tile in CSS or SVG.
  - The line icons from PR #1 give way to the product logos. Keep `ProjectIcon` only if a fallback needs it.
- **Contact** is `site.email` (pdyntechnology@gmail.com).
- **Hero buttons:**
  - "Explore projects" scrolls to `#projects`.
  - "Explore PDYN Tech ↗" opens `site.facebook` in a new tab.
- **No team section.** No team names appear anywhere.
- **Text on orange is ink** (`text-on-accent`).
- **No animation libraries.** No GSAP, Framer Motion, Lenis, or Locomotive. You write one small engine (§6). Claude's components already work without a library, so the page should too.
- **No scroll hijacking.** Native scroll, no wheel interception, no page snap points.

## 4. The nav

Dia's ask: you should see the site moving under the nav and always know where you are.

- **Placement:** fixed to the top, full width, 72px tall on desktop and 64px on mobile.
- **See-through:** `bg-bg/40 backdrop-blur-xl backdrop-saturate-150`. Content stays readable as it slides under. Below `scrollY` 8 the bar has no border; after that it gets `border-b border-line`.
- **Left:** `pdyn-mark.png` at 36px, then `pdyn-wordmark-pdyn-white.png` at 20px tall. Both link to `#top`. On desktop both start hidden and appear when the hero logo docks (§5.1).
- **Right:** the four `site.nav` anchors, then the "Get in touch" pill (`rounded-full bg-accent text-on-accent`) linking to `#contact`.
- **Scroll-spy:** a section is active when it crosses a line 40% down the viewport. Its link turns `text-accent`. Use one `IntersectionObserver` with a matching `rootMargin`, not a scroll listener. Update the hash with `history.replaceState` so the back button doesn't fill with entries.
- **Progress line:** a 2px orange line along the nav's bottom edge, `scaleX` from 0 to 1 over the full page, with transform-origin left.
- **Clicks:** `scrollIntoView` (smooth, or instant under reduced motion). Then move focus to the section's `h2`, which gets `tabIndex={-1}`. Give every section `scroll-margin-top` equal to the nav height.
- **Mobile:** a hamburger opens a full-height sheet (`bg-bg/95 backdrop-blur`). It holds the four anchors set large in `font-display`, the CTA, and the Facebook link.
  - Tapping a link closes the sheet, then scrolls.
  - The sheet traps focus, closes on Escape, and locks body scroll.

## 5. The scroll story

Two progress values appear below:
- **`p`:** a section's own progress. It is 0 when the section's top meets the viewport bottom, and 1 when its bottom leaves the viewport top.
- **`s`:** a pinned stage's progress. It is 0 when the stage pins, and 1 when it unpins.

Each section gets one signature move, listed here. Anything not listed stays still, apart from `Reveal`.

### 5.0 Intro (Claude's)

- `<IntroScreen />` is the first child of `<main>`.
- Put `data-pdyn-hero-mark` on the hero's tile image so the intro can land on it.
- Start the hero entrance only once `<html>` has `data-pdyn-intro="done"`. Use a `MutationObserver`, plus a check on mount. Claude sets the attribute for returning visitors and under reduced motion too.

### 5.1 Hero `#top`: mockup p.1 (desktop) and p.6 (phone)

**On screen**
- Left column: the eyebrow PADAYON TECH, the two-line headline with "profitable solutions." in orange, the sub, and the two buttons.
- Right column: the lockup over the orange bloom. That's the tile (`pdyn-mark.png`, about 220px, `shadow-lift`) above the full wordmark (about 300px wide).
- A scroll chevron sits bottom center and links to `#projects`.
- Height is `100svh` with no pin.

**Entrance** (after the intro, not scroll-linked)
- Headline lines rise 24px and fade in, 80ms apart, over 600ms, `ease-pdyn`. Then the sub, then the buttons.
- It runs once.

**Scroll** (`p` measured over the first 100svh of the page)
- **The dock, desktop ≥1024px only.** This is the hero's signature.
  - From `p` 0 to 0.8, the hero tile travels to the nav tile's position and shrinks to its size. Use translate and scale calculated from the two rects, measured on mount and resize.
  - The full wordmark fades out over 0 to 0.4.
  - At 0.8, hide the hero tile and show the nav tile and nav wordmark in the same frame. The visitor should see the logo leave the hero and dock in the nav.
  - Scrolling back up reverses all of it.
- The text column fades to 0 between 0.2 and 0.7. It doesn't move.
- The bloom slides 10vw down-left and scales to 1.15, so the orange carries into Projects.
- The chevron fades out between 0 and 0.3.

**Phone**
- The lockup sits under the buttons, as on mockup p.6.
- No dock; the nav logo shows from the start.
- The lockup scales from 1 to 0.92 and fades as it leaves.

**Reduced motion:** no entrance, no dock, and the nav logo shows from the start.

### 5.2 Projects `#projects`: the showcase

This is the section Dia cares about most. It should feel like the sybiome recording, re-lit in black and orange:
- website cards float in 3D, tilted, with smaller cards angled at the edges
- huge type sits behind them
- the field drifts like one slow orbit

**Structure**

```tsx
<section id="projects" aria-labelledby="projects-title">
  {/* eyebrow PROJECTS + sub, top-left, normal flow */}
  <div data-pdyn-scroll-stage className="relative" style={{ height: "calc(100svh + 4 * 70svh)" }}>
    <div className="sticky top-0 h-svh overflow-hidden">
      {/* giant headline layer, behind */}
      {/* <ProjectShowcase projects={projects} />, in front */}
    </div>
  </div>
  {/* the lineup: 2x2 grid */}
</section>
```

**Giant headline**
- "Four products, one way forward." in `font-display` 800 at `clamp(3rem, 9vw, 9.5rem)`, centered, with "way forward." in orange.
- It's the section's real `h2` (`id="projects-title"`), sitting at z-0 behind the cards. The cards overlap it, just like "you. limits." in the reference.

**Scroll beats**
- **Entering:** the giant headline scales from 1.1 to 1 and fades in as the stage reaches the pin.
- **Pinned (`s` 0 to 1):** `ProjectShowcase` reads the stage's progress and brings Sinag, then Segue, imy, and Sailo to the front. That part is Claude's.
  - Your part: by `s` 0.15 the giant headline dims to 0.35 opacity, so the cards read first.
  - Across the rest of `s` it drifts 4vw left.
- **Leaving:** the cards scatter (Claude's hand-off) and the giant headline fades to 0.

**The lineup**
- After the stage comes the 2x2 grid from mockup p.2, in the order Sinag, Segue, imy, Sailo.
- Each card shows the product logo top-left (44px, `rounded-mark`), then the mono category, the name, the summary, and the mono domain as a link.
- Sailo gets `shadow-featured` and its badge.
- Wrap the cards in `Reveal`, staggered 0/80/160/240.
- The grid is the scannable index, and it's what no-JS and reduced-motion visitors rely on.

**Phone:** the stage is `calc(100svh + 4 * 55svh)` and the giant headline wraps to two or three lines.

**Reduced motion:** no stage. The wrapper's height is auto and nothing sticks. Claude renders a snap row and the giant headline sits static above it.

### 5.3 Recognition `#recognition`: mockup p.3

**On screen**
- The eyebrow, "Sailo takes / 3rd Place.", and the event line.
- A mono stats row: "3rd of 15 finalists" and "100+ participants".
- The Sailo summary, the "View Sailo demo →" button, the mono domain, and the ALSO strip.
- `/brand/sailboat.svg` as a watermark on the right, over the bloom, at 15–20% opacity.

**Scroll beats**
- **Accent wipe.** This is the site-wide headline signature, reused in every section after the hero. "3rd Place." reveals left to right with `clip-path: inset(0 100% 0 0)` going to `inset(0 0 0 0)` between `p` 0.15 and 0.35.
- **Counting numbers.**
  - "15" and "100" count up from 0 between `p` 0.2 and 0.4. "100" gains its "+" when it lands.
  - The server HTML renders the final numbers, so no-JS visitors see the truth.
  - Use `tabular-nums` so the digits don't jitter.
- **The boat.** It moves from translateY 12vh to −12vh across `p`, slower than the page. It also rocks with `rotate(sin(p·π·2)·2deg)`.

**Phone:** the boat sits behind the headline at 10% opacity.

**Reduced motion:** everything static, final values.

### 5.4 The band

The white diagonal stripe from `4-vision-mission.png`.
- It's a full-bleed white bar between Recognition and About, 48px tall on desktop and 28px on phones, rotated −4°.
- As it passes through the viewport, it slides from translateX −30% to 0.
- It's the only white block on the site. Use it once, and mark it `aria-hidden`.

### 5.5 About `#about`

**Beat 1: mockup p.4 without the team**
- The eyebrow ABOUT, the headline "Built on one word: / Padayon.", and the sub "Padayon means keep going."
- The founder card: the original tile image at 112px on the left. On the right: the name, the role in mono caps, the descriptors joined with " · ", and the affiliation.
- Next to the card: the STUDENT-LED label, mono caps with a trailing orange rule, as in `3-about-remove-team.png`. Under it, the body from `pages.about.studentLed`.
- The accent wipe runs on "Padayon."

**Beat 2: Vision & Mission, copied from `4-vision-mission.png`**
- The eyebrow PDYN TECHNOLOGIES.
- The `h3` "Vision & / Mission" in `font-display`.
- A short orange dash, then the mono label VISION. Under it, the vision statement in `font-display` bold at `clamp(1.5rem, 3vw, 2.25rem)`, with "real opportunities." in orange.
- A short orange dash, then the mono label MISSION. Under it, the mission in `font-sans`, muted.
- The bloom sits on the right edge, as in the reference.

**Scroll beat: the vision statement lights up word by word**
- Split the statement into word spans on the server.
- Every word starts at 25% white. Between `p` 0.25 and 0.6, words switch to full white in reading order. "real opportunities." turns orange last.
- Screen readers must read one plain sentence, so the spans can't break it up. Never split into letters.
- The mission body uses `Reveal`.

**Reduced motion:** the statement shows fully lit from the start.

### 5.6 Contact `#contact`: mockup p.5

**On screen**
- The eyebrow, "Let's build the / next solution.", and the sub.
- An info list from `pages.contact.channels`: EMAIL, LOCATION, FACEBOOK. Each has an icon in a small bordered tile, a mono label, and a mono value.
- The form from PR #1, unchanged: Name, Email, Message, Send message. It follows `lib/contact-contract.ts`.

**Motion:** only the accent wipe and `Reveal`. People type here, so keep the section calm. The bloom breathes with `animate-breathe`.

### 5.7 Footer

- Left: the tile at 28px, then the PDYN wordmark image, then "TECHNOLOGIES" in tracked mono.
- Right: **Padayon.** in `font-display`, then "Keep going."
- A thin top border.

## 6. The scroll engine (`components/scroll/`)

- **One engine.** One client component mounts once on the page. It runs one passive `scroll` listener, one `ResizeObserver`, and one `requestAnimationFrame` per frame. It does nothing while `document.hidden`.
- **Registration.** Elements register through a hook, e.g. `useScrollBeat(ref, { range: [start, end], update(progress, el) })`.
- **Measuring.** Measure offsets on mount, on resize, and after `document.fonts.ready`. Never measure inside the frame.
- **Each frame.** Compute progress from cached offsets and `scrollY`. Write only `transform`, `opacity`, `clip-path`, or a custom property on a leaf element. Skip beats more than one viewport away.
- **No flash, no blank sections.** The final state is the CSS default. When the engine boots, it sets `data-scroll-ready` on `<html>`, and only then does CSS apply the "before" states. Visitors without JS or with slow JS see a finished page.
- **Reduced motion.** The engine never starts. Pinned stages collapse to `height: auto`.
- **Size.** Engine plus beats stay under 6 kB gzipped.

## 7. Bar to pass

- **Frame rate.** 60fps in Chrome DevTools at 4× CPU throttle on a 390×844 viewport, scrolling top to bottom. Attach the trace summary to the PR.
- **Lighthouse, mobile.** Performance ≥ 90, Accessibility 100, CLS ≤ 0.05. The LCP element is the hero headline.
- **Images.** Use `next/image` with real `sizes`. Only the hero tile gets `priority`.
- **Structure.** One `h1` (the hero headline) and an `h2` per section. Add a "Skip to content" link, keep tab order following the page, and keep focus rings visible (orange). Contrast passes AA.
- **Without JavaScript.** Every section shows, every anchor works, and the form posts.
- **Viewports.** Check at 360, 390, 768, 1024, and 1440. Match the mockups at 390 and 1440.

## 8. What makes a site look AI-generated (don't do these)

- **Decoration:** gradient text, glass cards, neon outlines, floating blobs that aren't the brand bloom, emoji.
- **Placeholders:** stock icons where an original logo exists. Lorem ipsum, or any invented copy, stat, testimonial, client, or date.
- **Motion:** motion on everything, parallax on paragraphs, springy bounce on text, typewriter effects, cursor trails.
- **Clutter:** shadows on every element. "Learn more" buttons.
- **Orange:** more than two orange things per screen. The featured Sailo card and the nav's active link are the allowed extras.
- **Layout:** centering everything. The brand sets text left on the dark side, with the logo over the bloom.

## 9. Done means

- [ ] One page, five sections, ids as in §3, old routes deleted.
- [ ] Original logos everywhere. Product logos on the cards. No retyped PDYN wordmark.
- [ ] Nav: see-through with blur, scroll-spy, progress line, logo dock (desktop), mobile sheet.
- [ ] Every beat in §5 works, reverses when scrolling up, and collapses under reduced motion.
- [ ] Hero buttons: projects anchor and Facebook. No team anywhere. Vision & Mission matches the reference.
- [ ] Contact shows EMAIL, LOCATION, FACEBOOK, and the form follows the contract.
- [ ] §7 is met. `pnpm lint && pnpm typecheck && pnpm build` passes.

## 10. PRs, in order

1. **Skeleton:** one page, sections and ids, content wired, the nav (see-through, scroll-spy, progress, anchors, mobile sheet), original logos, routes deleted. No scroll beats yet.
2. **Engine and hero:** the engine plus the hero entrance and dock.
3. **Projects:** the stage, giant headline, and lineup grid.
4. **Recognition:** its beats plus the band.
5. **About:** Padayon, the founder card, and the Vision & Mission light-up.
6. **Contact and audit:** contact polish, then the performance and accessibility pass.

Every PR includes 390px and 1440px screenshots and a short screen recording of the scroll. Keep each PR under ~400 changed lines where you can. Never push to `main`.

## 11. Stop and ask Dia when

- you need copy that isn't in `content/`
- a beat in §5 stutters on a real phone (propose a replacement and don't drop it quietly)
- you want any dependency
- Claude's real components behave differently from §5.0 or §5.2
