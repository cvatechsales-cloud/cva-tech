import SiteChrome from "@/components/SiteChrome";
import SectionLabel from "@/components/SectionLabel";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Services — CVA Technologies",
  description: "The full range of technology services CVA Technologies provides.",
};

const categories = [
  {
    name: "Development",
    items: ["Websites", "Web applications", "Mobile applications", "Custom software", "APIs & integrations"],
  },
  {
    name: "Automation",
    items: ["Business process automation", "AI workflows", "RPA", "Document automation", "Reporting"],
  },
  {
    name: "Cloud",
    items: ["Cloud migration", "Cloud architecture", "Cost optimisation", "Multi-cloud management"],
  },
  {
    name: "Infrastructure",
    items: ["Networking", "Servers", "Remote working setup", "Hardware procurement"],
  },
  {
    name: "Cybersecurity",
    items: ["Endpoint protection", "Identity & access", "Security monitoring", "Security reviews"],
  },
  {
    name: "Microsoft 365",
    items: ["Setup & migration", "Licensing guidance", "Ongoing administration", "Teams & SharePoint"],
  },
  {
    name: "Managed IT",
    items: ["Helpdesk support", "Infrastructure monitoring", "Backup", "Patch management"],
  },
  {
    name: "IoT",
    items: ["Sensors & devices", "Edge computing", "Machine monitoring", "Custom hardware"],
  },
  {
    name: "Domains & Hosting",
    items: ["Domain registration", "DNS management", "Website hosting", "Email hosting"],
  },
  {
    name: "Data & Analytics",
    items: ["Data pipelines", "Dashboards", "Data cleanup", "Reporting automation"],
  },
  {
    name: "AI Solutions",
    items: ["AI-assisted workflows", "Document processing", "Internal AI tools", "Evaluation & rollout"],
  },
  {
    name: "Consulting",
    items: ["IT strategy", "Technology audits", "Vendor selection", "Architecture reviews"],
  },
];

export default function ServicesPage() {
  return (
    <SiteChrome>
      <section className="border-b border-border bg-grid px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <SectionLabel tag="DIRECTORY">Everything we offer</SectionLabel>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Services
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">
            A full directory of what CVA Technologies does. If you don&apos;t
            see your exact problem listed, tell us anyway — most projects
            span more than one category.
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="rounded-xl border border-border bg-panel p-6"
            >
              <h2 className="font-display text-base font-medium text-lime">
                {cat.name}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                {cat.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-ink-faint">—</span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-4xl rounded-xl border border-border bg-panel/60 p-8 text-center">
          <p className="text-ink-muted">
            Not sure which category fits? That&apos;s normal — most problems
            don&apos;t arrive pre-sorted.
          </p>
          <Link
            href="/#contact"
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            Tell Us What You Need
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}
