import SectionLabel from "./SectionLabel";
import { ArrowRight } from "lucide-react";

const scenarios = [
  {
    title: "Automate a manual process",
    prompt:
      "\u201cYour team spends hours every week copying information between emails, spreadsheets and documents.\u201d",
    flow: ["Form", "Automation", "Database", "Approval", "Dashboard"],
  },
  {
    title: "Build a business application",
    prompt:
      "\u201cYour business relies on a spreadsheet for something that's actually become critical.\u201d",
    flow: ["Web App", "User Access", "Database", "Workflow", "Reporting"],
  },
  {
    title: "Connect your physical operations",
    prompt:
      "\u201cYou need visibility into equipment, machines or environmental conditions.\u201d",
    flow: ["Sensors", "IoT Gateway", "Cloud", "Dashboard", "Alerts"],
  },
];

export default function Possibilities() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <SectionLabel tag="POSSIBILITIES" center>Not case studies — starting points</SectionLabel>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            What could CVA build for you?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-muted">
            CVA is a new company — we won&apos;t pretend otherwise with invented
            client stories. These are illustrative scenarios showing how we
            think about a problem, not projects we&apos;ve delivered.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {scenarios.map((s) => (
            <div
              key={s.title}
              className="flex flex-col rounded-xl border border-border bg-panel p-6"
            >
              <span className="w-fit rounded border border-border-strong bg-void px-2 py-0.5 font-mono text-[10px] tracking-widest text-lime">
                EXAMPLE SOLUTION
              </span>
              <h3 className="mt-4 font-display text-lg font-medium text-ink">
                {s.title}
              </h3>
              <p className="mt-2 text-sm italic leading-relaxed text-ink-muted">
                {s.prompt}
              </p>

              <div className="mt-6 flex flex-1 flex-wrap items-center gap-1.5">
                {s.flow.map((step, i) => (
                  <span key={step} className="flex items-center gap-1.5">
                    <span className="rounded-md border border-border-strong bg-void px-2.5 py-1.5 font-mono text-[11px] text-ink-muted">
                      {step}
                    </span>
                    {i < s.flow.length - 1 && (
                      <ArrowRight size={12} className="text-ink-faint" />
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 font-mono text-xs text-ink-faint">
          Illustrative only — not completed projects, clients, or results.
        </p>
      </div>
    </section>
  );
}
