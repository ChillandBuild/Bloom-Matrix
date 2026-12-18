# Invariants, Tech Stack & File Map

## Tech Stack
- Framework: Next.js 16.2.9, App Router, React 19 + React DOM 19, TypeScript 5.
- Styling: Tailwind CSS v4 (`@tailwindcss/postcss`). Fonts via
  `next/font/google`: **Lora** (headlines, exposed as `--font-bm-serif`) and
  **Inter** (body/UI). No icon font — all icons are inline SVG.
- Design system: **Editorial Bloom** (2026-07-21), recoloured to a
  gold/platinum/silver luxury palette on 2026-07-29. Palette is cream
  `#F2EFE9`, ink `#141414`, gold `#C5A059` (labels, underlines, small accent
  dots, and — inside `HowWeWork` only — the motion-graphic fills/nodes),
  platinum `#C0C7D0` (button fills, default underline colour), plus a
  chrome/platinum `.text-emphasis-gradient` utility used for every
  `BrandHeadline` emphasis word. No blue or coral remain anywhere except the
  frozen `LogoWordmark` (see [[subsystem-notes]]). Tokens defined in
  `src/app/globals.css`. Original spec:
  `docs/superpowers/specs/2026-07-21-editorial-bloom-identity-redesign.md`
  (colour values in that doc are now superseded).
- Testing: Vitest (`npm run test:unit`) for pure logic, Playwright
  (`npm run test:e2e`) for page smoke + visual checks.
- Hosting: Vercel (`vercel.json`), `npm run dev|build|start` map to
  `next dev|build|start`.
- No backend/DB in this repo — it's a marketing landing page + a contact form
  + a website chat assistant (`/api/chat`, answered by Anril)
  (`src/components/ContactForm.tsx`) and an external product (Anril) linked in.

## Hard Invariants
- `vercel.json` permanently redirects `/anril`, `/anril/:path*`, `/aira` and
  `/aira/:path*` to the Anril app's own domain `https://www.anrilaitech.com`
  (decided 2026-11-12: the app dropped its `/anril` basePath, so the old
  proxy rewrite to `anrilai.vercel.app/anril` 404'd). Do not reinstate a
  rewrite/proxy: the app's canonical is anrilaitech.com and its root-level
  `/_next` assets would collide with this app's.
- `vercel.json` also 301-redirects host `bloommatrix.in` → `https://www.bloommatrix.in`
  as a safety net (the Vercel domain setting does the primary redirect).
- `tsconfig.json` strict mode must stay on.
- The `src/app` Next.js app is the tracked, real implementation. Do not treat
  the untracked root-level `index.html` / `style.css` / `script.js` / `assets/`
  as the live site — see [[subsystem-notes]] for why they exist.

## File Map
- `src/app/layout.tsx` — root layout, fonts, global metadata.
- `src/app/page.tsx` — homepage (hero + 3-step strip, positioning, services,
  products, "Selected international engagements" — keep as is — FAQ, CTA).
  Organization JSON-LD lives here only.
- Other routes: `/services`, `/products`, `/products/anril` (SoftwareApplication
  JSON-LD), `/about`, `/contact`, `/privacy`, `/terms`, `/insights` +
  `/insights/[slug]` (posts in `src/lib/content/insights.ts`), and country
  pages `/uae` `/uk` `/malaysia` `/singapore` (copy in
  `src/lib/content/countries.ts`, layout `src/components/CountryLandingPage.tsx`).
- `src/lib/site.ts` — single source for email, WhatsApp, GSTIN, LinkedIn, URLs.
- Every page sets `alternates.canonical`; `src/app/sitemap.ts` holds a real
  per-page lastModified date — bump it when a page's content changes.
- `FAQAccordion` uses native `<details>` so answers are in server HTML, and
  emits FAQPage JSON-LD itself.
- SEO structure (2026-11-26): six service landing pages at
  `/services/<slug>` (copy `src/lib/content/servicePages.ts`, route
  `src/app/services/[slug]/page.tsx`, Service schema), `/india` (home-market
  page, `INDIA` in countries.ts), extra posts in
  `src/lib/content/insightsMore.ts`, RSS at `/insights/feed.xml`. Internal
  links: `SERVICE_LINKS` in site.ts feeds the footer; home service cards,
  country-page bullets (`serviceHrefFor`) and posts (`related`) link to the
  service pages. Organization + WebSite JSON-LD are emitted once in
  `layout.tsx` with stable `@id`s (`ORG_ID`, `WEBSITE_ID`) that page schema
  references. Adding a service page or post: also add it to `public/llms.txt`.
  All service/post copy must come from company-and-brand.md — no invented
  prices, stats or clients.
- Every inner page renders `<BreadcrumbJsonLd trail={…} />` (BreadcrumbList
  schema, `src/lib/schema.ts`). New pages must add one.
- Insights posts are plain data in `src/lib/content/insights.ts` (blocks: p,
  h2, h3, ul, ol, table; inline `**bold**` and `[text](url)` via
  `InlineText`; optional `faqs` → FAQPage schema). Rendered by `PostBlock`.
- IndexNow: `scripts/indexnow.mjs` runs as `postbuild` on Vercel production
  builds only. It diffs the built sitemap against the live one and submits
  new/changed URLs, so a sitemap date bump is what notifies Bing. Key file:
  `public/ab10a25aca52fbb9c742ae17198ed6e4.txt` (public by design; do not
  delete or rename). `node scripts/indexnow.mjs --all` resubmits everything.
- `public/llms.txt` is supplied by the team; keep it in sync when pages or
  company facts change. `src/app/robots.ts` must stay open to all crawlers,
  AI crawlers included (owner's explicit instruction, 2026-11-26).
- `WhatsAppFloat` (own client component) hides on phones while any element
  with `data-whatsapp-float-avoid` is on screen (contact submit button).
- `ValuePropsSticky` is a pinned scroll-through from `md` up only; on phones
  it is a plain stacked list (pinning cropped the first prop).
- `src/components/SiteHeader.tsx` / `SiteFooter.tsx` — shared chrome.
- `src/components/brand/` — the brand primitives. `BrandFlower` is the single
  source of the flower (the "one-flower rule"); `LogoMark` (Cutout tile),
  `LogoWordmark` (frozen Bracket wordmark — never restyle), `LogoLockup`,
  and `BrandHeadline` (BM Serif + seeded-o / coral-tittle marks).
- `src/hooks/useSpinningFlower.ts` + `src/lib/spin.ts` — hero flower momentum.
- `src/components/ContactForm.tsx` — contact form panel; `src/app/api/contact/route.ts`
  sends via Resend to contact@bloommatrix.in and falls back to the Gmail inbox
  if Resend rejects it (unverified sender domain). Env: `RESEND_API_KEY`,
  optional `CONTACT_FROM_EMAIL` (needs bloommatrix.in verified in Resend),
  optional `CONTACT_RECIPIENT`.
- Website chat (2026-12-16): `src/components/ChatWidget.tsx` (floats above
  the WhatsApp icon; full screen on phones) → `src/app/api/chat/route.ts` →
  Anril's server-to-server `POST {ANRIL_API_BASE}/api/v1/companion/chat`
  with `Authorization: Bearer ANRIL_COMPANION_KEY`. Answers come from the
  Anril character (Agents → Characters) linked to the Bloom Matrix document
  collection. Env: `ANRIL_COMPANION_KEY` (acs_live_…, server only — never
  NEXT_PUBLIC), `ANRIL_COMPANION_ID`, optional `ANRIL_API_BASE` (default
  https://api.anrilaitech.com). The widget always renders; `layout.tsx`
  passes `live` = both env vars set. Without them (2026-12-17: Bloom Matrix
  tenant not yet created in Anril Agents) it runs in team mode: no
  /api/chat call, each question gets a "Send on WhatsApp" / "Email us"
  hand-off prefilled with the visitor's text. Adding the env vars + redeploy
  switches it to AI answers with no code change. Chose server-to-server over Anril's iframe widget so no
  signed pass ever reaches the browser (nothing to copy onto other sites).
  Anril has no daily cap for client keys, so the route brakes per IP
  (8/min, 60/day, in-memory per instance). Pure logic + tests: `src/lib/chat.ts`.
  Float-avoid logic shared via `src/hooks/useFloatAvoid.ts`.
  Panel behaviour (2026-12-18): the panel never opens by itself (the owner
  rejected a full auto-open). Instead, 3 s after landing (counted from page
  load), a frosted-glass "Ask us anything" pop-up appears beside the
  launcher, on all screen sizes; clicking it opens the chat, × dismisses it.
  Once per tab (sessionStorage `bm-chat-teaser-shown`, also set by a manual
  open). Panel is resizable on desktop (≥768px; full screen on phones) by
  dragging its top/left edges or top-left corner (anchored bottom-right),
  340×440 to 720×900, capped to the viewport; size kept in localStorage
  `bm-chat-size-v1`, double-click the corner to reset.
  Anril side (2026-12-18): the site now uses the dedicated **Bloom Matrix
  tenant** in Anril (not the earlier test character
  `d9da86c2-…` in the "Anril AI Tech" account). Its character is id
  `539debb0-95c1-4d8a-896c-9838097737c4` (created as an empty draft "New
  character"; the manager fills in persona, links the uploaded documents
  under Knowledge, and sets it **Live**: drafts only answer in the
  Playground). Vercel project `bloom-matrix` has `ANRIL_COMPANION_ID` set
  (Production); `ANRIL_COMPANION_KEY` must come from that tenant's Agents →
  API Keys, added as a Secret by a person, then redeploy. If the manager
  makes a different character instead, update `ANRIL_COMPANION_ID` to its
  id (shown in the character page URL) and redeploy.
- `src/app/icon.tsx` / `src/app/opengraph-image.tsx` — generated favicon and OG
  card. Both draw the flower unrotated and rotate via CSS: the OG renderer
  ignores SVG group transforms, and it cannot parse variable fonts (hence the
  static `src/app/_fonts/Lora-Regular.ttf`).
- `public/images/` — static image assets referenced by the Next app
  (e.g. `/images/logo.png`).
- Root-level `index.html`, `style.css`, `script.js`, `assets/`, `web` —
  untracked, not part of the live app. See [[subsystem-notes]].
