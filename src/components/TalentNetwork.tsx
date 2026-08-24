"use client";

import { Briefcase, GraduationCap, FolderKanban, PiggyBank } from "lucide-react";
import { openContactModal } from "./ContactModal";

const highlights = [
  { icon: Briefcase, label: "Real-world Projects" },
  { icon: GraduationCap, label: "Mentorship & Guidance" },
  { icon: FolderKanban, label: "Build Portfolio & Skills" },
  { icon: PiggyBank, label: "Earn While You Learn" },
];

const columns = [
  {
    title: "Students get",
    items: [
      "Paid project opportunities",
      "Real client experience",
      "Mentorship",
      "Portfolio development",
    ],
  },
  {
    title: "Businesses get",
    items: [
      "Flexible technical talent",
      "Fresh ideas",
      "Competitive project costs",
      "Access to emerging tech",
    ],
  },
  {
    title: "CVA provides",
    items: [
      "Solution architecture",
      "Project management",
      "Security oversight",
      "Quality control",
    ],
  },
];

export default function TalentNetwork() {
  return (
    <section
      id="talent-network"
      className="bg-panel/40"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="font-mono text-[11px] tracking-widest text-lime">
            THE CVA TALENT NETWORK
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Talent is everywhere.
            <br />
            <span className="text-lime">Opportunity isn&apos;t.</span>
          </h2>
          <p className="mt-4 max-w-lg text-ink-muted">
            Talented students, graduates and specialists, paired with senior
            engineers who own the architecture and sign off on every
            delivery. They get real-world experience. You get fresh talent
            and competitive solutions. Everyone wins.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {highlights.map((h) => (
              <span
                key={h.label}
                className="flex items-center gap-2 text-xs text-ink-muted"
              >
                <h.icon size={15} className="text-lime" />
                {h.label}
              </span>
            ))}
          </div>

          <button
            onClick={() => openContactModal("Something else")}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            Join the Network →
          </button>
        </div>

        <NetworkGraphic />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-4 md:grid-cols-3">
          {columns.map((col) => (
            <div
              key={col.title}
              className="rounded-xl border border-border bg-panel p-6"
            >
              <h3 className="font-display text-base font-medium text-lime">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {col.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-ink-faint">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NetworkGraphic() {
  const nodes = [
    [40, 40], [190, 25], [270, 90], [60, 130],
    [160, 150], [230, 190], [90, 200], [30, 90],
  ];
  const edges = [
    [0, 1], [1, 2], [0, 3], [1, 4], [3, 4],
    [4, 5], [3, 6], [0, 7], [4, 6],
  ];

  return (
    <div className="rounded-xl border border-border bg-panel p-6">
      <svg viewBox="0 0 300 230" className="h-auto w-full max-w-md mx-auto">
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="var(--color-border-strong)"
            strokeWidth="1"
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 4 ? 6 : 3.5}
            fill={i === 4 ? "var(--color-lime)" : "var(--color-ink-faint)"}
          />
        ))}
      </svg>
      <p className="mt-2 font-mono text-[10px] tracking-widest text-ink-faint">
        STUDENTS · SPECIALISTS · CVA
      </p>
    </div>
  );
}
