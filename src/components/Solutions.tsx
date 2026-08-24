import Link from "next/link";
import SectionLabel from "./SectionLabel";
import { solutions } from "@/lib/data";
import { ArrowRight, Check } from "lucide-react";

export default function Solutions() {
  return (
    <section id="solutions" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionLabel tag="SOLUTIONS">Five ways in</SectionLabel>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Our Solutions
        </h2>

        <div className="mt-12 space-y-4">
          {solutions.map((s, i) => (
            <div
              key={s.key}
              id={s.key}
              className="grid gap-6 rounded-xl border border-border bg-panel p-8 md:grid-cols-[220px_1fr_auto] md:items-center md:gap-10"
            >
              <div>
                <span className="font-mono text-xs text-ink-faint">
                  0{i + 1}
                </span>
                <div className="mt-1 font-mono text-sm tracking-widest text-lime">
                  {s.label}
                </div>
                <h3 className="mt-2 font-display text-xl font-medium text-ink">
                  {s.headline}
                </h3>
              </div>

              <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink-muted">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check size={14} className="mt-0.5 shrink-0 text-ink-faint" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href={`/solutions/${s.key}`}
                className="group inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-border-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-lime hover:text-lime"
              >
                {s.cta}
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
