import SectionLabel from "./SectionLabel";
import { GitBranch, Users, Target, Wallet, ShieldCheck } from "lucide-react";

const items = [
  {
    title: "Open Source First",
    body: "We evaluate open-source and modern technologies first to deliver maximum value without unnecessary licensing costs.",
    icon: GitBranch,
  },
  {
    title: "Talent Network",
    body: "Talented students, graduates and specialists, paired with senior engineers who own the architecture and sign off on every delivery.",
    icon: Users,
  },
  {
    title: "Solution Focused",
    body: "Technology should solve problems, not create them. We focus on what actually works for your business.",
    icon: Target,
  },
  {
    title: "Cost Effective",
    body: "Lean teams and flexible resources mean you pay for solutions, not unnecessary corporate overhead.",
    icon: Wallet,
  },
  {
    title: "Quality Assured",
    body: "Architecture, security and quality reviews ensure reliable, scalable and secure solutions.",
    icon: ShieldCheck,
  },
];

export default function WhyDifferent() {
  return (
    <section id="about" className="px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <SectionLabel tag="WHY CVA" center>Enterprise thinking, SME pricing</SectionLabel>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            IT Solutions. Built Differently.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <div key={item.title} className="bg-panel p-6">
              <item.icon size={20} className="text-lime" strokeWidth={1.75} />
              <h3 className="mt-4 font-display text-base font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
