"use client";

import { useState } from "react";
import SiteChrome from "@/components/SiteChrome";
import SectionLabel from "@/components/SectionLabel";
import { ArrowRight } from "lucide-react";

const whyJoin = [
  { title: "Paid project work", body: "Real client projects, not unpaid portfolio filler." },
  { title: "Mentorship", body: "Guidance from CVA's technical leads on architecture, code quality and how client work actually runs." },
  { title: "Industry exposure", body: "Work on problems real businesses have, not just coursework." },
  { title: "Portfolio development", body: "Shipped, client-facing work you can point to afterwards." },
];

const howItWorks = [
  { step: "Apply", body: "Tell us your skills, interests and availability." },
  { step: "Match", body: "We match you to a project that fits your skills and stretches them a little." },
  { step: "Build, with oversight", body: "You do the work; CVA provides architecture, direction and quality review." },
  { step: "Deliver & get paid", body: "Ship to the client, get paid, add it to your portfolio." },
];

export default function TalentNetworkPage() {
  const [tab, setTab] = useState<"student" | "business">("student");

  return (
    <SiteChrome>
      <section className="border-b border-border bg-grid px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionLabel tag="ECOSYSTEM">Talent is everywhere</SectionLabel>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            The CVA Talent Network
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            CVA connects businesses with talented students, graduates and
            technology specialists from universities and technology
            communities — supervised by CVA&apos;s own architecture, project
            management and quality control.
          </p>
        </div>
      </section>

      <section className="border-b border-border px-6 pt-10">
        <div className="mx-auto flex max-w-3xl gap-2">
          <button
            onClick={() => setTab("student")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              tab === "student"
                ? "bg-lime text-void"
                : "border border-border-strong text-ink-muted hover:text-ink"
            }`}
          >
            I&apos;m a student / graduate
          </button>
          <button
            onClick={() => setTab("business")}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              tab === "business"
                ? "bg-lime text-void"
                : "border border-border-strong text-ink-muted hover:text-ink"
            }`}
          >
            I&apos;m hiring for a project
          </button>
        </div>
      </section>

      {tab === "student" ? (
        <>
          <section className="border-b border-border px-6 py-16">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-mono text-xs tracking-widest text-ink-faint">
                WHY JOIN
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {whyJoin.map((w) => (
                  <div key={w.title} className="rounded-xl border border-border bg-panel p-5">
                    <h3 className="font-display text-base font-medium text-ink">{w.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-muted">{w.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border-b border-border bg-panel/40 px-6 py-16">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-mono text-xs tracking-widest text-ink-faint">
                HOW IT WORKS
              </h2>
              <div className="mt-6 space-y-4">
                {howItWorks.map((s, i) => (
                  <div key={s.step} className="flex gap-4">
                    <span className="font-mono text-sm text-lime">0{i + 1}</span>
                    <div>
                      <h3 className="font-display text-base font-medium text-ink">{s.step}</h3>
                      <p className="mt-1 text-sm text-ink-muted">{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <ApplyForm
            title="Apply to join"
            fields={["Name", "University / graduation year", "Skills / stack", "Portfolio or GitHub link", "Availability"]}
          />
        </>
      ) : (
        <>
          <section className="border-b border-border px-6 py-16">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-mono text-xs tracking-widest text-ink-faint">
                WHAT YOU GET
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { title: "Flexible technical talent", body: "Scale a team up for a project without a permanent hire." },
                  { title: "Fresh ideas", body: "Current graduates bring current tools and current thinking." },
                  { title: "Competitive project costs", body: "Lean teams mean you pay for the work, not overhead." },
                  { title: "CVA oversight throughout", body: "Architecture, project management and quality control stay with CVA, not just the student team." },
                ].map((w) => (
                  <div key={w.title} className="rounded-xl border border-border bg-panel p-5">
                    <h3 className="font-display text-base font-medium text-ink">{w.title}</h3>
                    <p className="mt-1.5 text-sm text-ink-muted">{w.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <ApplyForm
            title="Tell us about the project"
            fields={["Company", "Contact name", "Email", "Project description", "Rough timeline"]}
          />
        </>
      )}
    </SiteChrome>
  );
}

function ApplyForm({ title, fields }: { title: string; fields: string[] }) {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
        <form
          className="mt-6 grid gap-5 rounded-xl border border-border bg-panel p-6 sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          {fields.map((f) => (
            <div key={f}>
              <label className="mb-2 block text-xs font-medium tracking-wide text-ink-muted">
                {f}
              </label>
              <input
                className="w-full rounded-lg border border-border-strong bg-void px-4 py-2.5 text-sm text-ink outline-none focus:border-lime"
              />
            </div>
          ))}
          <button
            type="submit"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            Submit
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>
      </div>
    </section>
  );
}
