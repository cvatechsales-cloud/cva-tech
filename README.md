# CVA Technologies — Website

Next.js 16 / TypeScript / Tailwind v4 build of the homepage, based on the
full site brief. This first pass covers the **homepage only** — see
"What's next" below for the rest of the site.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Contact form (Resend)

The homepage contact form sends to **cva.tech.sales@gmail.com** via
[Resend](https://resend.com) (100 emails/day free, no credit card).

1. Sign up at resend.com and copy your API key.
2. Copy `.env.example` to `.env.local` and paste the key in:
   ```
   RESEND_API_KEY=re_your_key_here
   ```
3. Run `npm run dev` and submit the form to test it — the email arrives
   from `onboarding@resend.dev` (Resend's default sender, works
   immediately with no domain setup). Once `hello@cva-technologies.com`
   is live, verify that domain in Resend and switch the `from` address
   in `src/app/api/contact/route.ts`.

The talent-network apply/hire forms are still UI-only — same fix
pattern, just a second API route, ask if you want that wired up too.

## Deploy

1. Push this to GitHub.
2. Import the repo into Vercel — it auto-detects Next.js, no config
   needed.
3. **Before the first deploy (or right after), add the environment
   variable**: Vercel project → Settings → Environment Variables →
   add `RESEND_API_KEY` with the same value from your `.env.local`.
   Without this the contact form will show an error instead of sending.
4. Point `cva-technologies.com` at the Vercel project once deployed
   (Settings → Domains).

## Design system

- **Background**: near-black charcoal (`#0a0b0d`), panels at `#131519`
- **Accent**: electric lime (`#c6ff3d`) — used sparingly, one signature
  colour rather than a rainbow of accents
- **Type**: Space Grotesk (display), Inter (body), JetBrains Mono
  (labels, technical/system text) — self-hosted via `@fontsource`, no
  external font CDN calls
- **Signature motif**: the "problem → solution" terminal log in the hero,
  echoed by the mono eyebrow labels used as section markers throughout
- Tokens live in `src/app/globals.css`

## Structure

```
src/
  app/
    layout.tsx      — fonts, metadata
    page.tsx         — homepage assembly
    globals.css      — design tokens
  components/        — one file per homepage section
  lib/data.ts        — editable content (challenge cards, solution copy)
```

Content for the challenge grid and solutions sections lives in
`src/lib/data.ts` — edit copy there without touching component code.

## Pages built so far

- `/` — homepage
- `/solutions/build`, `/automate`, `/connect`, `/manage`, `/iot` — one
  dynamic route (`src/app/solutions/[slug]/page.tsx`) driven by
  `src/lib/data.ts`, so editing copy doesn't touch page code
- `/services` — full service directory, grouped by category
- `/open-source` — philosophy + decision framework page
- `/talent-network` — toggles between a student/graduate view and a
  business-hiring view, each with its own application form
- `/about` — company story and delivery model

## What's next (not yet built)

- `/case-studies` — intentionally omitted; the brief says don't fabricate
  case studies, so this needs real project write-ups before it goes live
- `/contact` as its own route — contact form currently lives inline on
  the homepage at `/#contact`
- The stats/social-proof strip was deliberately left out — the brief
  says never invent numbers, and there's nothing real yet to put there
- All forms (homepage contact, talent network apply/hire) are UI-only —
  wire them to an email service (e.g. Resend) or a backend before launch
- SEO metadata, sitemap.xml, robots.txt for the full route set
- Client portal / student portal / auth — future-phase per the brief,
  not part of this build

Happy to keep building this out in follow-up sessions — one page/section
at a time is easiest to review.
