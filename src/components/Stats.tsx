const stats = [
  { value: "—", label: "Projects Delivered" },
  { value: "—", label: "Happy Clients" },
  { value: "—", label: "Student & Graduate Network" },
  { value: "24/7", label: "Monitoring & Support" },
];

export default function Stats() {
  return (
    <section className="border-t border-border bg-panel/40 px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-semibold text-lime">
                {s.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-ink-faint">
                {s.label}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center font-mono text-xs text-ink-faint">
          Figures to be replaced with real numbers as CVA delivers its first
          projects — nothing here is fabricated.
        </p>
      </div>
    </section>
  );
}
