import SectionLabel from "./SectionLabel";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    title: "Invoice Processing Automation",
    before: "8 hours/week of manual work",
    solution: "Automated extraction + approval workflow",
    after: "30 minutes/week",
  },
  {
    title: "IT Management for an SME",
    before: "Manual, ad-hoc IT administration",
    solution: "Microsoft 365 + endpoint management + monitoring",
    after: "Centralised IT management",
  },
  {
    title: "Factory Machine Monitoring",
    before: "No real-time visibility",
    solution: "IoT sensors + edge device + dashboard",
    after: "Real-time visibility",
  },
];

export default function CaseStudies() {
  return (
    <section className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel tag="EXAMPLES">Illustrative, not client work</SectionLabel>
            <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Real Problems. Real Solutions.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cases.map((c) => (
            <div
              key={c.title}
              className="flex flex-col rounded-xl border border-border bg-panel p-6"
            >
              <h3 className="font-display text-base font-medium text-ink">
                {c.title}
              </h3>
              <div className="mt-5 space-y-3 text-sm">
                <Row label="Before" value={c.before} />
                <div className="flex justify-center text-ink-faint">
                  <ArrowRight size={14} className="rotate-90" />
                </div>
                <Row label="CVA Solution" value={c.solution} highlight />
                <div className="flex justify-center text-ink-faint">
                  <ArrowRight size={14} className="rotate-90" />
                </div>
                <Row label="After" value={c.after} />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 font-mono text-xs text-ink-faint">
          Illustrative examples of the kind of work CVA does — not client
          case studies. Real project write-ups will replace these as
          they&apos;re completed.
        </p>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-void px-4 py-3">
      <div
        className={`font-mono text-[10px] tracking-widest ${
          highlight ? "text-lime" : "text-ink-faint"
        }`}
      >
        {label.toUpperCase()}
      </div>
      <div className="mt-1 text-ink-muted">{value}</div>
    </div>
  );
}
