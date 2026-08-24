"use client";

import SectionLabel from "./SectionLabel";
import { challenges } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";
import { openContactModal } from "./ContactModal";

export default function ChallengeGrid() {
  return (
    <section className="bg-panel/40 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <SectionLabel tag="START HERE" center>Diagnose, don&apos;t decide</SectionLabel>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            What&apos;s your IT challenge?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-ink-muted">
            Start with your problem. We&apos;ll handle the technology.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
          {challenges.map((c) => (
            <button
              key={c.title}
              onClick={() => openContactModal()}
              className={`group relative flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-200 hover:-translate-y-1 ${
                c.friendly
                  ? "border-lime/40 bg-lime/[0.06] hover:border-lime"
                  : "border-border bg-panel hover:border-border-strong"
              }`}
            >
              <div>
                <span className="font-mono text-[11px] tracking-widest text-ink-faint">
                  {c.code}
                </span>
                <h3 className="mt-3 font-display text-sm font-medium leading-snug text-ink">
                  {c.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {c.body}
                </p>
              </div>
              <ArrowUpRight
                size={16}
                className="mt-4 text-ink-faint transition-colors group-hover:text-lime"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
