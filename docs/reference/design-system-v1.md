# PDYN Technologies

Making bad situations into profitable solutions.

PDYN Technologies (Padayon Tech) is the tech brand of Padayon. *Padayon* means "keep going", and the brand's look says the same thing: a mark where a check dips and then shoots up as an arrow, set in white on a black ground that burns orange from one corner. This system is distilled from the two official brand visuals (the 16:9 banner and the square lockup in **Assets → Imagery**).

## Brand voice

- **Short and declarative.** Headlines are one sentence and end with a full stop: "Making bad situations into profitable solutions."
- **Problem, then payoff.** Set up the hard part in `fg`, land the outcome in `accent`. The payoff is always the last phrase.
- **Practical, not hype.** Say what the thing does and for whom. Avoid "revolutionary", "next-gen", "disrupt".
- The eyebrow names the speaker, not the topic: `PADAYON TECH`, `PDYN LABS`, `CASE STUDY`.

## Colour

The palette is black, one orange and white, with silver as a cool counter-light. Rough proportions on any piece: **~60% ink, ~30% orange (mostly as gradient glow), ~10% white**.

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| PDYN Orange | `orange-500` | #FF6A00 | Rules, primary buttons, gradient core |
| Headline accent | `orange-400` | #FF8A1F | Payoff phrase on dark |
| Ember ramp | `orange-600` → `orange-900` | #E45D00 → #3F1D07 | Gradient falloff only |
| Ink | `ink-900` | #0A0A0B | Ground, the arrow, text on orange |
| Void | `ink-950` | #050506 | Deepest centre of heroes |
| Silver glow | `silver-400` | #9D9D9E | Cool corner light |
| White | `white` | #FFFFFF | Mark tile, wordmark, headlines |

Build UI with the semantic tokens (`bg`, `surface`, `fg`, `fg-muted`, `accent`, `brand`, `on-brand`, `border`); they switch between the **Dark** theme (primary, matches the brand art) and **Light** (warm `paper` ground for documents).

**Contrast rules.** White on `orange-500` is only 2.9:1: never put white text on orange. Use `on-brand` (ink) instead, 6.9:1. On light grounds the accent becomes `orange-700` (4.9:1) because `orange-400` fails there.

### The signature gradient

Brand backgrounds are a black field with blurred light coming in from the corners: a large orange bloom from one corner and a silver glint from the opposite one. Recreate it with stacked radial gradients:

```css
background:
  radial-gradient(60% 70% at 100% 30%, #ff6a00 0%, #e45d00 25%, #713206 55%, transparent 75%),
  radial-gradient(35% 45% at 0% 0%, #9d9d9e 0%, #1e1e1e 60%, transparent 100%),
  radial-gradient(40% 50% at 0% 100%, #3f1d07 0%, transparent 100%),
  #0a0a0b;
```

Move the bloom to whichever corner sits behind the logo; keep text over the black part (the left half of the banner, the centre of the square).

## Typography

The brand art uses a very wide, heavy display face for headlines, a wide grotesque for the PDYN wordmark, and a monospace for the eyebrow. The original font files were not supplied, so this system uses Google Fonts stand-ins: **Unbounded** (display), **Archivo** (text) and **JetBrains Mono** (labels). Load them with:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800&family=JetBrains+Mono:wght@500&family=Unbounded:wght@600;800&display=swap">
```

- `hero` / `h1`: tight leading (0.95–1), negative tracking, sentence case.
- `eyebrow`: uppercase mono, tracked 0.4em, preceded by a 64px (`space-16`) `brand` rule with a `space-8` gap.
- `wordmark-sub`: only for "TECHNOLOGIES" under the wordmark.
- Never set body copy in the display face.

## Layout

- **The banner pattern:** eyebrow → hero headline (2–3 lines, last phrase in `accent`) on the left 60%; logo lockup on the right, vertically centred, over the orange bloom.
- Generous margins: `space-24` around heroes, `space-16` between sections.
- Left-aligned text. Centre only the stacked logo lockup.

## Logo

- **Mark:** white rounded tile (`radius-mark`, 21% of its side) with the ink check-to-arrow. The arrow is single-weight, square-cut and mitred.
- **Lockup:** mark above **PDYN** in white, with **TECHNOLOGIES** tracked out beneath at the wordmark's width.
- Clear space: at least the arrow's stroke height × 4 on every side.
- On busy or orange grounds, the tile carries `shadow-lift`.
- Don't recolour the tile orange, outline it, rotate the arrow, or place the white lockup on `paper`. On light grounds, put the lockup on an `ink-900` panel, or use the mark tile alone with `shadow-lift`.

## Iconography

Follow the arrow: thick, single-weight strokes, square caps, sharp mitred corners, no rounded ends, no fills or duotone. Ink on light, white on dark, `brand` only for one highlighted icon per view.

## Assumptions and gaps

- Hex values were sampled from the two supplied images; gradient stops are approximate by nature.
- Typefaces are stand-ins until the real font files are added to `fonts/`.
- No vector (SVG) logo was supplied: the mark and lockup in Assets are high-res PNG crops of the official art. Replace them with SVG masters when available.
