import SiteChrome from "@/components/SiteChrome";
import SectionLabel from "@/components/SectionLabel";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Open Source Approach — CVA Technologies",
  description: "How CVA Technologies decides between open source, commercial, cloud and custom technology.",
};

const factors = [
  {
    title: "Cost",
    body: "Licence fees add up fast, especially per-seat pricing that scales with headcount. Open source removes that cost where the tooling is mature enough to rely on.",
  },
  {
    title: "Security",
    body: "Open source isn't automatically more or less secure than commercial software — it depends on maintenance, patching and how it's configured. We evaluate each option on its actual track record.",
  },
  {
    title: "Support",
    body: "Some open-source projects have excellent community support; others don't. Where reliability matters, we factor in whether a project has active maintainers or a commercial support option behind it.",
  },
  {
    title: "Lock-in",
    body: "Commercial platforms can make it expensive to leave once you're in. We weigh that against the benefits of a vendor's ecosystem and support before recommending it.",
  },
];

export default function OpenSourcePage() {
  return (
    <SiteChrome>
      <section className="border-b border-border bg-grid px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionLabel tag="APPROACH">No licence-fee bias</SectionLabel>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            We don&apos;t sell licences.
            <br />
            We solve problems.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            Open source gives businesses access to powerful technology
            without automatically locking them into expensive licensing
            models. That doesn&apos;t mean open source is always the right
            call — it means it&apos;s always on the table.
          </p>
        </div>
      </section>

      <section className="border-b border-border px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-mono text-xs tracking-widest text-ink-faint">
            HOW WE DECIDE
          </h2>
          <p className="mt-4 text-ink-muted">
            We evaluate four kinds of technology on every project, and pick
            based on what the business actually needs — not which product
            has the biggest licence fee, and not open source for its own
            sake either.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["OPEN SOURCE", "COMMERCIAL", "CLOUD", "CUSTOM"].map((a) => (
              <div
                key={a}
                className="rounded-lg border border-border-strong bg-panel px-5 py-4 text-center font-mono text-xs tracking-widest text-ink-muted"
              >
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-panel/40 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-mono text-xs tracking-widest text-ink-faint">
            WHAT WE WEIGH
          </h2>
          <div className="mt-6 space-y-6">
            {factors.map((f) => (
              <div key={f.title}>
                <h3 className="font-display text-lg font-medium text-ink">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="text-ink-muted">
            Want a second opinion on a technology decision you&apos;re
            already weighing?
          </p>
          <Link
            href="/#contact"
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            Talk It Through
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}
