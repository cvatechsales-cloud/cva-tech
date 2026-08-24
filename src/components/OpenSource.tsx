"use client";

import SectionLabel from "./SectionLabel";
import { ArrowRight } from "lucide-react";
import { openContactModal } from "./ContactModal";

const approaches = ["OPEN SOURCE", "COMMERCIAL", "CLOUD", "CUSTOM"];

export default function OpenSource() {
  return (
    <section id="open-source" className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <SectionLabel tag="APPROACH">No licence-fee bias</SectionLabel>
        <h2 className="max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          We don&apos;t sell licences.
          <br />
          We solve problems.
        </h2>
        <p className="mt-4 max-w-2xl text-ink-muted">
          Open source gives businesses access to powerful technology without
          automatically locking them into expensive licensing models. We
          evaluate the technology based on what&apos;s appropriate for your
          business — not which product has the biggest licence fee.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {approaches.map((a) => (
            <span
              key={a}
              className="rounded-full border border-border-strong bg-panel px-4 py-2 font-mono text-xs tracking-widest text-ink-muted"
            >
              {a}
            </span>
          ))}
        </div>

        <button
          onClick={() => openContactModal()}
          className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-lime"
        >
          Explore our open source approach
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </section>
  );
}
