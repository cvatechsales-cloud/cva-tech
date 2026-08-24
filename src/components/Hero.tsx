"use client";

import { ArrowRight, Code2, Users, DollarSign, ShieldCheck } from "lucide-react";
import TerminalPanel from "./TerminalPanel";
import { openContactModal } from "./ContactModal";

const stages = ["BUILD", "AUTOMATE", "CONNECT", "SECURE", "MANAGE"];

const capabilities = [
  { icon: Code2, label: "Open Source First Approach" },
  { icon: Users, label: "Flexible Talent Network" },
  { icon: DollarSign, label: "Cost-Effective Solutions" },
  { icon: ShieldCheck, label: "Quality & Security Focused" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(198,255,61,0.08),transparent)]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-12 pt-10 md:pt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-strong bg-panel px-3 py-1 font-mono text-xs text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            SYSTEM STATUS: TAKING ON NEW PROBLEMS
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[64px]">
            Your IT Problem.
            <br />
            Our{" "}
            <span className="relative inline-block text-lime">
              Solution.
              <svg
                viewBox="0 0 240 12"
                className="absolute -bottom-1 left-0 h-2.5 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8 C 40 2, 80 10, 120 6 S 200 2, 238 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="signal-line"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-ink-muted">
            Build it. Automate it. Connect it. Secure it. Manage it.
          </p>

          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink-faint">
            From a small business needing its first website to an
            organisation requiring custom applications, cloud
            infrastructure, automation, IoT or managed IT — CVA Technologies
            builds practical technology without the enterprise price tag.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => openContactModal()}
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
            >
              Tell Us What You Need
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
            <a
              href="#solutions"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink-muted"
            >
              Explore Solutions
            </a>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-ink-faint">
            {stages.map((s, i) => (
              <span key={s} className="flex items-center gap-3">
                <span className="tracking-widest text-ink-muted">{s}</span>
                {i < stages.length - 1 && (
                  <span className="text-border-strong">→</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div>
          <TerminalPanel />
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {capabilities.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-2.5 rounded-lg border border-dashed border-lime/35 bg-panel/60 px-3 py-2.5 backdrop-blur-sm"
              >
                <c.icon size={16} className="shrink-0 text-lime" />
                <span className="text-[11px] font-medium leading-tight text-ink">
                  {c.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
