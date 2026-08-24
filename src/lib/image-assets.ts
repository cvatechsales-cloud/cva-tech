/**
 * CVA Technologies — Visual Asset Manifest
 * ------------------------------------------------
 * This file is a REGISTRY, not an active dependency. Nothing in the site
 * currently imports from here — no component behavior or design changes
 * as a result of this file existing. It exists so that when real images
 * are ready, there's one place that defines exactly what's needed, at
 * what size, and where the file goes.
 *
 * Workflow once an image is ready:
 *   1. Drop the file into the exact `path` listed below (inside /public).
 *   2. Flip that entry's `status` to "ready".
 *   3. Only then update the relevant component to render it — a separate,
 *      deliberate step, not automatic just because the file exists.
 *
 * Status values:
 *   "placeholder" — slot defined, no file yet, folder has a .gitkeep
 *   "ready"       — file exists at `path` and is safe to wire in
 *
 * Sourcing rules (per the brand brief):
 *   - No hotlinked URLs, ever — files must live in /public/images.
 *   - No copyrighted images used without an explicit licence.
 *   - No stock photography implying fake clients, offices, or team photos
 *     CVA doesn't actually have.
 *   - Style target where photography is used: dark, premium, technical,
 *     cinematic — consistent with the site's charcoal + lime system.
 */

export type ImageAsset = {
  /** Stable key components will eventually import by, e.g. imageAssets.heroMain */
  key: string;
  /** Path relative to /public — this is exactly where the file must be saved */
  path: string;
  /** Where on the site this is used */
  usedIn: string;
  /** Recommended pixel dimensions (width x height) */
  dimensions: string;
  /** Draft alt text — refine once the actual image is chosen */
  alt: string;
  /** Art direction notes specific to this slot */
  notes: string;
  status: "placeholder" | "ready";
};

export const imageAssets: ImageAsset[] = [
  {
    key: "heroMain",
    path: "/images/hero/hero-main.jpg",
    usedIn: "Homepage hero, right-hand visual (currently the terminal-log panel)",
    dimensions: "1200x1000",
    alt: "Technology workspace representing CVA's problem-solving approach",
    notes:
      "Dark, premium, technical — avoid generic 'people pointing at laptop' stock photography.",
    status: "placeholder",
  },
  {
    key: "solutionBuild",
    path: "/images/solutions/build/card-bg.jpg",
    usedIn: "Solutions section, BUILD card background (homepage)",
    dimensions: "800x400",
    alt: "Software development and code",
    notes: "Currently an illustrated SVG pattern (patterns.tsx). Would replace that, not sit alongside it.",
    status: "placeholder",
  },
  {
    key: "solutionBuildWebDev",
    path: "/images/solutions/build/web-development.jpg",
    usedIn: "/solutions/build detail page — Websites / Web applications item",
    dimensions: "800x600",
    alt: "Web development workspace",
    notes: "Illustrates a specific item within the Build solution's detail breakdown, not the category card itself.",
    status: "placeholder",
  },
  {
    key: "solutionBuildMobileDev",
    path: "/images/solutions/build/mobile-development.jpg",
    usedIn: "/solutions/build detail page — Mobile applications item",
    dimensions: "800x600",
    alt: "Mobile app development",
    notes: "Illustrates a specific item within the Build solution's detail breakdown.",
    status: "placeholder",
  },
  {
    key: "solutionBuildApiDev",
    path: "/images/solutions/build/api-development.jpg",
    usedIn: "/solutions/build detail page — APIs & integrations item",
    dimensions: "800x600",
    alt: "API development and integration",
    notes: "Illustrates a specific item within the Build solution's detail breakdown.",
    status: "placeholder",
  },
  {
    key: "solutionAutomate",
    path: "/images/solutions/automate/card-bg.jpg",
    usedIn: "Solutions section, AUTOMATE card background",
    dimensions: "800x400",
    alt: "Automated workflow and process visualization",
    notes: "Currently an illustrated SVG pattern (patterns.tsx).",
    status: "placeholder",
  },
  {
    key: "solutionConnect",
    path: "/images/solutions/connect/card-bg.jpg",
    usedIn: "Solutions section, CONNECT card background",
    dimensions: "800x400",
    alt: "Cloud and network connectivity",
    notes: "Currently an illustrated SVG pattern (patterns.tsx).",
    status: "placeholder",
  },
  {
    key: "solutionManage",
    path: "/images/solutions/manage/card-bg.jpg",
    usedIn: "Solutions section, MANAGE card background",
    dimensions: "800x400",
    alt: "IT infrastructure monitoring and management",
    notes: "Currently an illustrated SVG pattern (patterns.tsx).",
    status: "placeholder",
  },
  {
    key: "solutionIot",
    path: "/images/solutions/iot/card-bg.jpg",
    usedIn: "Solutions section, IoT & Smart Tech card background",
    dimensions: "800x400",
    alt: "IoT sensors and connected devices",
    notes: "Currently an illustrated SVG pattern (patterns.tsx).",
    status: "placeholder",
  },
  {
    key: "talentNetworkMain",
    path: "/images/talent-network/main.jpg",
    usedIn: "Talent Network page/section",
    dimensions: "1200x800",
    alt: "Collaborative technology work environment",
    notes:
      "Must not be a fake team/office photo implying an established company — abstract or illustrative if photography isn't authentic to CVA.",
    status: "placeholder",
  },
  {
    key: "aboutMain",
    path: "/images/about/main.jpg",
    usedIn: "About page",
    dimensions: "1200x800",
    alt: "CVA Technologies working environment",
    notes: "Same authenticity constraint as talent-network — no fabricated office/team imagery.",
    status: "placeholder",
  },
  {
    key: "openSourceMain",
    path: "/images/open-source/main.jpg",
    usedIn: "Open Source page",
    dimensions: "1200x800",
    alt: "Open source technology and collaboration",
    notes: "Optional — page currently works fine text-only with the approach pills.",
    status: "placeholder",
  },
];

/** Convenience lookup: imageAssets keyed by `key` instead of array index */
export const imageAssetsByKey = Object.fromEntries(
  imageAssets.map((a) => [a.key, a])
) as Record<string, ImageAsset>;
