# PDYN Technologies — Brand & UI Plan (pdyntech.com)

Put this file at `docs/BRAND.md` in the repo. Put the reference files in `docs/reference/` (see section 9).

## 1. Brand core
- **Name:** PDYN Technologies, also known as Padayon Tech. Short mark: **PDYN**.
- **Meaning:** "Padayon" (Visayan) = *keep going*.
- **Tagline / mission:** Making bad situations into profitable solutions.
- **Positioning:** Community-centered software engineering from Pasig, Philippines. A student-led tech venture from PUP Sta. Mesa.
- **Sign-off:** "Padayon. Keep going."
- **Voice:** plain, confident, short sentences. Civic-minded, not corporate. No buzzwords. Say what the product does for a real person.

## 2. Logo
- White rounded square (app-icon shape) holding a bold black arrow glyph: a short dip down-right, then a long sweep up-right to an arrowhead (a setback that turns into growth).
- Wordmark "PDYN" in a heavy wide geometric sans; lockup "PDYN / TECHNOLOGIES" with "TECHNOLOGIES" letter-spaced small caps underneath.
- Nav version: small icon + "PDYN". Hero version: large icon + full lockup on the orange glow.
- Clear space: at least the arrow's stroke width x4 on every side. Never recolor the square; on light backgrounds invert (black square, white arrow).

## 3. Color
| Token | Value (approx., confirm from logo files) | Use |
|---|---|---|
| `--bg` | #0A0A0A | page background |
| `--surface` | #121212 | cards, inputs |
| `--border` | rgba(255,255,255,0.10) | card and input borders |
| `--text` | #FFFFFF | headings, body |
| `--text-muted` | #A3A3A3 | sub-copy, labels |
| `--accent` | #F26A0F | CTAs, highlighted headline words, active nav, eyebrow dash |
| `--accent-glow` | radial #F26A0F -> transparent | hero glow, mostly upper right |

Rules: orange is the only accent. Use it on at most one or two things per screen (a headline phrase plus the primary button). Glows are soft, large and off-center, never a hard block.

## 4. Typography
- **Display:** heavy wide geometric sans (Syne ExtraBold, Unbounded, or Clash Display — pick one). Headlines 2 lines max, last phrase in orange: "Making bad situations / into **profitable solutions.**"
- **Mono labels:** eyebrows like `—— PROJECTS`, category tags (CIVIC TECH), URLs, stats. JetBrains Mono or IBM Plex Mono, uppercase, wide tracking.
- **Body:** clean sans (Inter or Geist), 16 to 18px, muted color.

## 5. Components
- **Nav:** logo left; Projects, Recognition, About, Contact; orange pill button "Get in touch". Active link orange. Mobile: hamburger.
- **Eyebrow:** short orange line + mono uppercase label.
- **Buttons:** primary = solid orange with white label, 8px radius; secondary = 1px white outline.
- **Cards:** dark surface, thin border, 12px radius, line icon top-left, mono category, project name, one-line description, mono URL. Featured card (Sailo) gets an orange border and soft orange inner glow plus a badge ("3rd Place · VELO × NOIR Finals").
- **Stat strip:** mono, bordered box ("ALSO  1st Runner-Up · USAII Global Hackathon 2026 · Undergraduate").
- **Form:** dark inputs, thin borders, full-width orange submit.
- **Footer:** "PDYN TECHNOLOGIES" left, "Padayon. Keep going." right.
- **Icons:** thin line icons (sun for Sinag, route for Segue, chat bubble for imy, sailboat for Sailo).

## 6. Pages (from the mockups)
1. **Home** — eyebrow PADAYON TECH; headline; sub; buttons "Explore projects" + "See Sailo demo"; big logo lockup on orange glow; scroll chevron.
2. **Projects** — "Four products, **one way forward.**" Sub: "Built by PDYN Technologies, also known as Padayon Tech." 2x2 cards, then the 3D showcase (section 7).
3. **Recognition** — "Sailo takes **3rd Place.**" VELO × NOIR Agentic Payment Hackathon Finals; 3rd of 15 finalists, 100+ participants; "View Sailo demo →"; sailboat line-art watermark; ALSO strip. Add TulongAI (USAII 1st Runner-Up, team) and convex (OpenAI Build Week, team).
4. **About** — "Built on one word: **Padayon.**" / "Padayon means keep going." Founder card: Dia Aviles, Founder & CEO, Writer · Public Servant · IT Student, PUP Sta. Mesa. Mission / Student-led / Team (Helena Herrero · Ethan Baltazar).
5. **Contact** — "Let's build **the next solution.**" / "Tell us about the problem. We'll keep going from there." Email pdyntechnology@gmail.com, Pasig City, Philippines, pdyntech.com. Form: Name, Email, Message, Send message.
6. **Mobile** — same hero stacked: text, buttons, then logo lockup.

## 7. Motion
- **Intro (before landing):** black screen with orange radial glows; the PDYN arrow draws itself in, bolder than the reference, with a white glow and soft shadow; arrowhead lands, logo square snaps in around it, then fades to Home. About 2.5 to 3s. Once per session, skippable, respects reduced motion. Reference: `pdyn-arrow-only.mp4` (concept only, make it bolder).
- **Project showcase:** 3D carousel of tilted perspective cards (center large, sides small and angled) drifting and rotating through the projects; one card can expand into a full panel. Reference: the sybiome.com screen recording. Re-skin in black + orange.
- **General:** fade-up reveals on scroll, glow slowly breathing, hover lifts on cards. Keep 60fps on phones.

## 8. Project sub-brands
Each product gets its own mark in the PDYN style (white rounded square, bold black glyph) so they sit together as a family, while the live apps keep their own colors.
- **Sinag** — "a ray of light". SK council transparency app (minutes, ledger, budgets, youth polls). Its app uses white + Philippine flag blue, red, yellow. Mark idea: sun rays.
- **Segue** — day planner that re-routes itself when life goes off-script. Mark idea: a path that bends without stopping.
- **imy** ("I Miss You") — learns how someone writes so you can chat with that style again. Mark idea: chat bubble with a soft heart or echo.
- **Sailo** — freight advances for island shipping lines on Stellar, AI agent capped on-chain. Mark idea: sailboat (already used as line art).

## 9. Sources (put copies in `docs/reference/`)
- `PDYN-Tech-Website-Mockups.pdf` — 6 mockups (Home, Projects, Recognition, About, Contact, mobile)
- `pdyn-arrow-only.mp4` — intro concept
- `showcase-reference.mov` — 3D carousel reference (sybiome.com)
- Logo source files (SVG/PNG) — still needed
- Facebook page: https://web.facebook.com/profile.php?id=61595269470373
- Repos: krstndiane/pdyntech.com, krstndiane/sinag, krstndiane/segue, krstndiane/imy, krstndiane/noirxvelo (Sailo), varietase/convex
- Live: sinag / segue / imy / sailo .pdyntech.com, TulongAI https://zys1b.github.io/usahacakthon-system3/

---

## 10. Lead implementation notes (how this maps to the repo)

- **Tokens:** `app/theme.css` is the code version of §3–5. Use its Tailwind utilities, not raw hex.
- **Copy:** `content/site.ts` (`site`, `pages`) and `content/projects.ts` hold all text from §1 and §6.
- **Button label on orange:** §5 says white. The repo uses **ink (`text-on-accent`, #0A0A0A)**, because white on #F26A0F is about 3:1 and fails WCAG AA for 16px text. The nav pill and "Send message" in the mockups already use dark text. Dia can override this.
- **Accent:** #F26A0F, from this file. The older design system (`reference/design-system-v1.md`) used #FF6A00 fills with #FF8A1F text. This file wins.
- **Fonts:** Unbounded (display), Inter (body), JetBrains Mono (labels), loaded in `app/fonts.ts`.
- **Logo files:** `public/brand/pdyn-mark.png` and `pdyn-wordmark-white.png` come from the design system. `pdyn-mark.svg` and `pdyn-arrow.svg` are lead redraws traced from the PNG. Replace them with official vector masters when available.
- **Showcase reference:** the sybiome.com recording is in Dia's Downloads as `Screen Recording 2026-12-18 at 1.16.44_AM.mov`. It's 43MB, so it isn't committed. Key frames are in `reference/showcase-reference-frames-{1,2}.jpg`.

## 11. Dia's notes, 2026-12-18 (these override §5–6 where they differ)

- **One page.** Every section lives on `/` and the nav scrolls to it. The nav stays see-through, so you watch the content move under it.
- **Hero secondary button:** "Explore PDYN Tech ↗" opens the Facebook page. It replaces "See Sailo demo"; the Sailo demo link stays in Recognition.
- **About:** the Team block is removed. Vision & Mission joins About, laid out as in `reference/dia-notes-2026-12-18/4-vision-mission.png`.
- **Contact:** EMAIL pdyntechnology@gmail.com, LOCATION, and FACEBOOK.
- **Logos:** use the original files. That means the PDYN tile PNG, the wordmarks keyed from the original lockup, and each product's own app logo on cards.
- **Motion:** scroll-driven, and the project showcase follows the sybiome recording.
