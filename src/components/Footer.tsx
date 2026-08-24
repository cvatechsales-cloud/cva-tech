const columns = [
  {
    title: "Solutions",
    links: ["Build", "Automate", "Connect", "Manage", "IoT"],
  },
  {
    title: "Services",
    links: [
      "Development",
      "Cloud & Infrastructure",
      "Automation",
      "Cybersecurity",
      "Managed IT",
    ],
  },
  {
    title: "Company",
    links: ["About", "Our Approach", "Case Studies", "Talent Network"],
  },
  {
    title: "Support",
    links: ["Contact", "Client Portal", "FAQs"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-panel font-mono text-sm font-medium text-lime">
                cv
              </span>
              <span className="font-display text-[15px] font-semibold text-ink">
                CVA Technologies
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-ink-muted">
              IT Solutions. Built Differently.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs tracking-widest text-ink-faint">
                {col.title.toUpperCase()}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} CVA Technologies. All rights reserved.</span>
          <span className="font-mono">cva.tech.sales@gmail.com</span>
        </div>
      </div>
    </footer>
  );
}
