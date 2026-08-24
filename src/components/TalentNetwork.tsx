import SectionLabel from "./SectionLabel";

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
      className="border-t border-border bg-panel/40 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <SectionLabel tag="ECOSYSTEM">Talent is everywhere</SectionLabel>
            <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              The CVA Talent Network
            </h2>
            <p className="mt-4 max-w-2xl text-ink-muted">
              CVA connects businesses with talented students, graduates and
              technology specialists from universities and technology
              communities — supervised by CVA&apos;s own architecture, project
              management and quality control.
            </p>
          </div>
          <NetworkGraphic />
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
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
    <div className="hidden rounded-xl border border-border bg-panel p-4 lg:block">
      <svg viewBox="0 0 300 230" className="h-auto w-full">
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
