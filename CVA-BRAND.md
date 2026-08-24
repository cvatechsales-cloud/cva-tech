# CVA Technologies — Brand Reference

This is the canonical source of truth for CVA's positioning, visual
identity, and content rules. When in doubt on a design or copy decision,
this document wins over any single past conversation or brief.

## Positioning

**Primary tagline:** Your IT Problem. Our Solution.
**Secondary line:** IT Solutions. Built Differently.

CVA Technologies is an IT solutions company focused on SMEs and growing
businesses. It provides practical technology across software development,
web/mobile applications, business automation, AI workflows, cloud,
Microsoft 365, infrastructure, networking, cybersecurity, managed IT,
IoT, and domains/hosting.

**Core promise:** Customers don't need to know which technology they
need. They explain the business problem; CVA determines the appropriate
solution. This is the literal thesis of the challenge-selector section
on the homepage ("What's your IT challenge?") and the closing "You Don't
Need To Speak IT" section — it should show up in copy anywhere the site
talks about how engagement starts.

**What a visitor should feel:** "These people can solve my IT problem."
**What a visitor should NOT feel:** "This is just a group of students."

## Tone

Professional · Clear · Approachable · Technical but understandable ·
Confident · Practical · Honest.

Not: corporate jargon, hype, or exaggerated claims. Explain technical
concepts simply, but don't dumb down — the audience includes people
who do understand IT and will notice if something's technically loose.

## Language — avoid / prefer

**Avoid:** corporate jargon · "cheap IT" · "cheap developers" ·
"students will build your software" · fake statistics · fake
testimonials · fake case studies · fake client logos · overclaiming.

**Prefer:** "cost-effective" · "practical" · "flexible" · "technology
that makes sense" · "built around your business" · "tell us what you're
trying to achieve" · "we'll figure out the technology."

The distinction matters: "cheap" implies corners are cut; "cost-effective"
implies the same price outcome through a smarter operating model. Every
piece of new copy should default to the second framing.

**Key message** (used verbatim in the homepage's closing section):
*"You don't need to speak IT. Tell CVA what you're trying to achieve.
We'll figure out the technology."*

## The talent network — how to talk about it

This is the single most sensitive positioning point in the whole brand.
Get it wrong and the site reads as a cut-rate freelancer marketplace
instead of a professional technology company.

CVA's delivery model uses a flexible network of students, graduates, and
technology specialists working **under CVA's direction** — this is a
genuine cost/flexibility advantage, not something to downplay, but it
must always be paired with the oversight framing:

- CVA owns solution architecture, project management, quality control,
  security oversight, and the client relationship end to end.
- The talent network is the advantage *behind* the company, not the
  product being sold.
- Never write copy implying junior talent works unsupervised, or that
  cost savings come from inexperience rather than a lean operating model.

Approved phrasing pattern: *"Talented students, graduates and
specialists, paired with senior engineers who own the architecture and
sign off on every delivery."* Avoid: describing the network as "cheap,"
"just students," or any framing that could be reworded as "we're
affordable because we're inexperienced."

## Content rules — no exceptions

CVA is a new company. The site must never imply otherwise. Specifically,
never fabricate:

- Client names, logos, or testimonials
- Case studies or completed project claims
- Revenue figures, project counts, or "years of experience"
- Team or office photography implying an established company
- A physical address or phone number not explicitly confirmed as real

Where the site shows illustrative content (e.g. "What Could We Build For
You?"), it must be clearly labeled as an example/scenario, not dressed
up to look like a real client outcome.

**Confirmed real contact details:** `cva.tech.sales@gmail.com`. Nothing
else is confirmed — do not add a phone number or address until the
person running the project explicitly provides one.

## Visual identity

**Palette** (defined as CSS custom properties in `globals.css`):

| Token | Hex | Use |
|---|---|---|
| `--color-void` | `#0a0b0d` | Page background |
| `--color-panel` | `#131519` | Card/section backgrounds |
| `--color-panel-raised` | `#191c21` | Elevated surfaces |
| `--color-border` | `#24272d` | Default borders |
| `--color-border-strong` | `#34383f` | Emphasized borders, hover states |
| `--color-ink` | `#f3f5f0` | Primary text |
| `--color-ink-muted` | `#9aa0a8` | Secondary text |
| `--color-ink-faint` | `#5c6169` | Tertiary/label text |
| `--color-lime` | `#c6ff3d` | Primary accent — CTAs, links, highlights |
| `--color-cyan` | `#4fd8e8` | Rare secondary accent |

**Per-solution accent colors** (defined in `lib/solutions.ts`):
Build `#c6ff3d` (lime) · Automate `#ffbd3e` (amber) · Connect `#4fb8ff`
(blue) · Manage `#a96cff` (purple) · IoT `#52f0d2` (cyan-green)

**Typography:** Space Grotesk (display/headings), Inter (body), JetBrains
Mono (labels, technical/system text, code-style elements). Self-hosted
via `@fontsource` — deliberately not `next/font/google`, to avoid any
external font CDN dependency.

**Logo:** `public/logo-mark.svg` — a circuit-trace "C" with connector
nodes, echoing the site's terminal-log and network-node motifs. Also
used as the favicon (`src/app/icon.svg`). Standalone lockup/badge
variants exist for external use (social profiles, documents) — ask if
these need regenerating.

**Signature visual language:** grid backgrounds, network-node diagrams,
terminal/code-style panels, mono-font system labels ("SYSTEM STATUS:
...", section eyebrow tags). This is a deliberate "systems status /
engineering lab" identity — not generic SaaS, not a student portfolio,
not a cut-rate agency look.

## Design principles

- Dark backgrounds, thin borders, generous spacing, moderate corner
  rounding. Glow/neon effects used sparingly, never on every element.
- Hover behavior: cards lift slightly (`-translate-y-1`), any imagery
  scales ~1.03–1.06x, buttons use subtle scale transitions.
- All animation respects `prefers-reduced-motion`.
- No stock photography implying a fake team, office, or client base.
  Until real photography exists, illustrated SVG patterns
  (`src/components/patterns.tsx`) fill that role — they're
  brand-consistent and carry zero licensing risk.

## Technical foundation

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + React 19,
deployed on Vercel, contact form wired to Resend. See `README.md` for
setup/deploy instructions and `VISUAL-ASSETS.md` for the image asset
system. Data lives in `src/lib/solutions.ts` (the five solution
categories) and `src/lib/site.ts` (challenge cards, conversation
examples) — not a single monolithic data file.

## Operating model

How a project actually moves through CVA, end to end — this is the
mechanism behind the "CVA remains responsible for delivery" claim made
throughout this document, not just a slogan:

```
Website (lead generation) + Brand (positioning)
                ↓
        Customer problem
                ↓
        Technical triage
                ↓
        Solution proposal
                ↓
        CVA delivery team
     (student / graduate / specialist)
                ↓
          CVA QA / QC
                ↓
            Delivery
                ↓
        Managed service
```

Two things this makes concrete:

1. **Triage and proposal happen before any student/graduate/specialist
   is assigned.** The technology decision is CVA's, not delegated to
   whoever ends up on the delivery team.
2. **QA/QC sits between delivery-team output and the customer**, every
   time — this is the actual mechanism (not just a claim) behind "CVA
   owns quality control."

This flow is the reference for anything the site says about *how
engagement works* — e.g. a future "How We Work" section, or the
Talent Network page's "How it works" steps, should stay consistent
with this pipeline rather than inventing a different one.

## Working conventions on this project

- Incremental changes only; verify build + lint + typecheck after each
  stage before moving to the next.
- Don't replace the framework, introduce a new UI library, or rewrite
  working components without a specific reason tied to the approved
  direction.
- When a request conflicts with something in this document (especially
  the no-fabrication rules or the talent-network framing), flag it
  rather than silently complying or silently ignoring it.
