import SectionLabel from "./SectionLabel";
import { challenges } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function ChallengeGrid() {
  return (
    <section className="border-t border-border bg-panel/40 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionLabel tag="START HERE">Diagnose, don&apos;t decide</SectionLabel>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          What&apos;s your IT challenge?
        </h2>
        <p className="mt-3 max-w-lg text-ink-muted">
          Start with your problem. We&apos;ll handle the technology.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c) => (
            <a
              key={c.title}
              href="#contact"
              className={`group relative flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                c.friendly
                  ? "border-lime/40 bg-lime/[0.06] hover:border-lime"
                  : "border-border bg-panel hover:border-border-strong"
              }`}
            >
              <div>
                <span className="font-mono text-[11px] tracking-widest text-ink-faint">
                  {c.code}
                </span>
                <h3 className="mt-3 font-display text-lg font-medium text-ink">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {c.body}
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="mt-6 text-ink-faint transition-colors group-hover:text-lime"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
