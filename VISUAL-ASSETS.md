# Visual Asset System

This is infrastructure only — adding these files does not change how the
site currently looks. Nothing here is wired into any component yet.

## What this is

A prepared place for real images to live, plus a single manifest
(`src/lib/image-assets.ts`) that documents every image slot the site will
eventually use: where the file goes, what size it should be, and what
it's for.

## Folder structure

```
public/images/
  hero/                    — homepage hero visual
  solutions/
    build/
    automate/
    connect/
    manage/
    iot/                   — one folder per solution card background
  talent-network/
  about/
  open-source/
```

Each folder currently contains only a `.gitkeep` file so the empty
structure survives a Git commit. Real images replace/join that file.

## How to add a real image later

1. Get the file's dimensions right (see `src/lib/image-assets.ts` for the
   recommended size per slot).
2. Save it to the exact path listed for that slot.
3. Update that entry's `status` to `"ready"` in `image-assets.ts`.
4. Only then — as a separate, deliberate step — update the relevant
   component to actually render it. Populating a folder does not change
   the site by itself; a component has to be told to use the image.

## Sourcing rules

- No hotlinked URLs — every image must be a real file inside
  `public/images`.
- No copyrighted images without an explicit licence (stock sites like
  Unsplash/Pexels for free-licensed options, or a paid stock library).
- No fabricated team, office, or client photography — CVA is a new
  company and the site shouldn't imply an established one.
- Style target: dark, premium, technical, cinematic — consistent with
  the existing charcoal + lime system, not generic bright-office stock
  photography.

## Current state

Every slot is `"placeholder"` — the site currently uses the illustrated
SVG patterns (`src/components/patterns.tsx`) for the solution cards and
the terminal-log panel for the hero visual. Those stay exactly as they
are until a specific decision is made to replace them.
