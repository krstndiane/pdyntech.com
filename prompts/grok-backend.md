# Grok: backend, SEO, CI (`feat/backend`)

You're building the server side of pdyntech.com: the contact API, metadata/SEO, and CI.

**First:** read `AGENTS.md` in full, then `docs/BRAND.md` (voice and colors, for OG images and email copy). Work only on branch `feat/backend`. You own `app/api/**`, `lib/server/**`, `.github/workflows/**`, `.env.example`, and these app files: `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.*`, `app/icon.*`, `app/apple-icon.*`, `app/manifest.ts`. You don't own pages, components, `content/**`, or theme files.

This is **Next.js 16**. Check `node_modules/next/dist/docs/` (route handlers, metadata, sitemap, robots, OG images) before relying on memory. `cacheComponents` is enabled.

## 1. `POST /api/contact` (`app/api/contact/route.ts`)

Follow `@/lib/contact-contract` exactly: request shape, `CONTACT_LIMITS`, and the response shape and status codes. It's lead-owned, so import it and don't edit it. Put logic in `lib/server/` and keep the route handler thin.

- **Validation:** use `zod` in `lib/server/contact-schema.ts`. Trim strings, check email format, and enforce `CONTACT_LIMITS`. Return 400 with `fieldErrors` keyed by field.
- **Honeypot:** if `company` is non-empty, return `200 { ok: true }` and send nothing.
- **Rate limit:** `lib/server/rate-limit.ts`, keyed by client IP (`x-forwarded-for` first hop, then `x-real-ip`). Allow 5 requests per 10 minutes per IP and return 429 past that. Build an in-memory sliding window as the default, which is best-effort on serverless. Put it behind a small interface so a durable store (e.g. Upstash Redis) can be dropped in later via env vars. Document that trade-off in a code comment and in the PR.
- **Send:** use **Resend** in `lib/server/email.ts`.
  - `from`: `CONTACT_FROM_EMAIL` (e.g. `PDYN Website <contact@pdyntech.com>`). The pdyntech.com domain must be verified in Resend.
  - `to`: `CONTACT_TO_EMAIL`, defaulting to `site.email` from `@/content/site` (pdyntechnology@gmail.com).
  - `replyTo`: the sender's email.
  - Subject: `New message from {name} via pdyntech.com`.
  - Send a plain-text body plus simple HTML, with all user input HTML-escaped.
- **Errors:** on a Resend failure, log server-side and return `500 { ok: false, error: "..." }` with a generic message. Never leak provider errors or env values.
- Accept only `application/json`. Reject other methods (export only `POST`). Cap the body size and reject anything oversized.
- Mark server-only modules with `import "server-only"` (add the package if needed).

### `.env.example`
Document every variable with a comment and **no real values**:
```
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
```
Also list any rate-limit store vars you add (optional). In the PR, tell Dia which vars to set in Vercel (Production and Preview) and that the domain must be verified in Resend.

## 2. Metadata / OG (`lib/server/seo.ts` and app metadata files)

`lib/server/seo.ts` is currently a stub. Keep the signatures of `rootMetadata` and `pageMetadata({ title, description?, path })` exactly as they are, because the layout and every page already use them. Fill them in:

- `metadataBase` = `site.url`, title template, and description from `site.sub`.
- Open Graph (`type: website`, `siteName`, `locale: en_PH`, url, images) and a Twitter `summary_large_image` card.
- Canonical URLs per page, `icons`, and `themeColor` / `viewport` with `#0A0A0A` (use the correct Next 16 export for viewport).
- `app/opengraph-image.tsx`: 1200×630, in the style of the Home mockup (`docs/reference/PDYN-Tech-Website-Mockups.pdf` p.1, and `docs/reference/pdyn-banner-16x9.png`).
  - Background: #0A0A0A with an orange bloom upper-right (#F26A0F) and a faint silver glint top-left.
  - Left side: the eyebrow "PADAYON TECH" and the tagline, with "profitable solutions." in orange.
  - Right side: the PDYN mark tile. Draw it from the geometry in `public/brand/pdyn-mark.svg`.
  - If you need fonts here, load them in the file (Unbounded or Inter). Don't touch `app/fonts.ts`.
- `app/icon.svg` (or `icon.tsx`) and `app/apple-icon.png`: the PDYN mark from `public/brand/pdyn-mark.svg`.
- Optional: JSON-LD `Organization` (name, url, email, founder, address locality Pasig City, PH) exported from `lib/server/seo.ts` as a helper. Codex can render it later. Mention it in the PR.

## 3. `sitemap.xml` and `robots.txt`

- `app/sitemap.ts`: `/`, `/projects`, `/recognition`, `/about`, `/contact`, using absolute URLs from `site.url`.
- `app/robots.ts`: allow all, disallow `/api/`, and point to the sitemap. Non-production Vercel deploys (`VERCEL_ENV !== "production"`) should disallow everything.

## 4. CI (`.github/workflows/ci.yml`)

- Runs on `pull_request` into `main` and on `push` to `main`.
- Ubuntu, `pnpm/action-setup` (version from `packageManager` in package.json), `actions/setup-node` with the Node LTS and pnpm cache, then `pnpm install --frozen-lockfile`.
- Steps: `pnpm lint`, `pnpm typecheck`, `pnpm build`.
- `concurrency` cancels superseded runs on the same PR. Use least-privilege `permissions: contents: read`.
- The build must not need real secrets. Make the contact route read env vars lazily (at request time), so the build passes without `RESEND_API_KEY`.

## Suggested PR sequence

1. CI workflow (small; lands first so every later PR gets checked).
2. SEO: seo.ts, OG image, sitemap, and robots.
3. Contact API: schema, rate limit, email, route, and `.env.example`.

Before every push, run `pnpm lint && pnpm typecheck && pnpm build`. Never push to `main`. Rebase on `main` after each merge. When you're unsure (e.g. which Resend sender address to use), ask Dia.
