# Gemini: brand marks brief (for Dia to paste into Gemini)

> **Dia:** paste everything below the line into Gemini and **attach** these files:
> - `public/brand/pdyn-mark.png` (the PDYN mark, the style to match)
> - `public/brand/pdyn-mark.svg` (the same mark as a vector, for exact geometry)
> - `docs/reference/pdyn-lockup-on-gradient.png` (how it sits on the brand gradient)
> - `docs/reference/PDYN-Tech-Website-Mockups.pdf` page 3 (the Recognition page with the sailboat line art)
>
> Put the results in `public/brand/` with the exact filenames listed under Deliverables. Then hand them to the lead, who will commit them on a `feat/brand` branch. Gemini never touches the repo.

---

You're designing a small family of logo marks for **PDYN Technologies** (also called Padayon Tech, from Pasig, Philippines; "Padayon" means *keep going*). The attached PDYN mark is the parent. Every new mark must look like it came from the same hand.

## The parent style (match it exactly)

- **Tile:** a white (#FFFFFF) rounded square, app-icon shape, with corner radius = **21% of the side**. It has no border, gradient, or texture.
- **Glyph:** one **bold black** (#0A0A0A) glyph in the middle.
  - It uses **single-weight thick strokes** (stroke ≈ 8% of the tile side; 48 on a 600 tile).
  - Its corners are **square-cut and mitred sharp**, with **no rounded ends**, no fills inside outlines, no second color, and no gradients.
  - It reads at 16px.
- The glyph occupies roughly the middle 60% of the tile, optically centered, with generous clear space.
- Every mark must work on the black background (#0A0A0A) the site uses. The white tile does that by itself.
- **Inverted variant** for light backgrounds: a black tile with a white glyph.

## The four product marks

1. **Sinag** ("a ray of light"): a civic-tech app that helps youth councils (SK) keep their records open. The idea is **sun rays**: a simple sun or rising rays built from straight thick strokes, no circle fill.
2. **Segue**: a day planner that re-routes itself when plans change. The idea is **a path that bends without stopping**: one continuous stroke that turns a corner or two and keeps going, optionally with a square-cut arrow end like the PDYN arrow.
3. **imy** ("I Miss You"): an app that learns how someone writes so you can chat in that style again. The idea is **a chat bubble with a soft heart or an echo**, such as a bubble outline with a small heart or a second offset bubble. It stays bold and geometric. "Soft" is in the meaning, not in rounded strokes.
4. **Sailo**: freight advances for island shipping lines, guarded by an AI that can't overspend. The idea is **a sailboat**: one or two triangular sails and a hull, built from thick straight strokes.

Give **2 options per product** first so Dia can pick. Then produce the final set for the chosen option.

## Sailboat line art (separate from the Sailo mark)

This is a large decorative **line drawing of a sailboat** used as a watermark on the Recognition page (see mockup page 3, right side):
- Two sails (main and jib), a hull, and a few wave lines under the hull.
- **Thin, even, white strokes** (about 1/150 of the width), with rounded joins allowed here because this is illustration, not a logo. It has no fills and a transparent background.
- A wide composition, about 4:3, that still reads at low opacity (15–25%) over an orange glow.

## Deliverables (exact filenames)

All SVGs need:
- a clean `viewBox` (600×600 for marks)
- no embedded raster images, no unnecessary transforms, no editor metadata
- strokes either kept as strokes or expanded to paths, consistently
- colors as plain hex

| File | What |
|---|---|
| `sinag-mark.svg`, `segue-mark.svg`, `imy-mark.svg`, `sailo-mark.svg` | White tile with the black glyph, 600×600 viewBox |
| `sinag-mark-inverse.svg`, … (×4) | Black tile with the white glyph |
| `sinag-glyph.svg`, … (×4) | The glyph alone, no tile, `stroke="currentColor"` so the site can recolor it |
| `sinag-mark-512.png`, … (×4) | 512×512 PNG of the white-tile mark, transparent outside the tile |
| `sailboat.svg` | The thin white line-art sailboat, transparent background |
| `pdyn-mark-master.svg` | Optional: a clean vector master of the parent PDYN mark (white tile, black arrow), traced to match `pdyn-mark.png` exactly |

## Don't

- Don't recolor the tile, add an outline, rotate glyphs, or add text inside the tile.
- Don't use thin or hairline strokes in the marks (only the sailboat line art is thin).
- Don't use the products' own app colors. Sinag's app uses Philippine-flag colors, but the **family mark stays black and white**.
