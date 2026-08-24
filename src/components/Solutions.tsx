import Link from "next/link";
import SectionLabel from "./SectionLabel";
import { solutions } from "@/lib/solutions";
import { ArrowRight, Check, Code2, Cog, Cloud, Monitor, Wifi } from "lucide-react";
import {
  BuildPattern,
  AutomatePattern,
  ConnectPattern,
  ManagePattern,
  IotPattern,
} from "./patterns";

const patterns = {
  build: BuildPattern,
  automate: AutomatePattern,
  connect: ConnectPattern,
  manage: ManagePattern,
  iot: IotPattern,
};

const icons = {
  build: Code2,
  automate: Cog,
  connect: Cloud,
  manage: Monitor,
  iot: Wifi,
};

export default function Solutions() {
  return (
    <section id="solutions" className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <SectionLabel tag="SOLUTIONS" center>Five ways in</SectionLabel>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Our Solutions
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {solutions.map((s) => {
            const Pattern = patterns[s.key as keyof typeof patterns];
            const Icon = icons[s.key as keyof typeof icons];
            return (
              <div
                key={s.key}
                id={s.key}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-panel transition-all duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-lg hover:shadow-black/20"
              >
                <div className="relative h-24 overflow-hidden bg-void">
                  <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                    <Pattern />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-panel" />
                </div>

                <div className="flex flex-1 flex-col p-6 pt-0">
                  <div
                    className="relative -mt-7 mb-3 flex h-14 w-14 items-center justify-center self-center rounded-full border-2 bg-panel shadow-lg shadow-black/30"
                    style={{ borderColor: s.accent, color: s.accent }}
                  >
                    <Icon size={22} strokeWidth={2} />
                  </div>
                  <h3
                    className="text-center font-display text-lg font-semibold"
                    style={{ color: s.accent }}
                  >
                    {s.label}
                  </h3>
                  <p className="mt-1.5 text-center text-sm text-ink-muted">
                    {s.headline}
                  </p>
                  <ul className="mt-5 flex-1 space-y-1.5 text-sm text-ink-muted">
                    {s.items.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check size={13} className="mt-0.5 shrink-0 text-ink-faint" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/solutions/${s.key}`}
                    className="group mt-5 inline-flex w-fit items-center gap-1.5 whitespace-nowrap font-mono text-xs font-medium tracking-wide transition-opacity hover:opacity-80"
                    style={{ color: s.accent }}
                  >
                    EXPLORE {s.label.split(" ")[0]}
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
