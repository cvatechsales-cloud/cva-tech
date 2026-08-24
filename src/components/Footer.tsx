"use client";

import Image from "next/image";
import { openContactModal } from "./ContactModal";

const columns = [
  {
    title: "Solutions",
    links: [
      { label: "Build", href: "/solutions/build" },
      { label: "Automate", href: "/solutions/automate" },
      { label: "Connect", href: "/solutions/connect" },
      { label: "Manage", href: "/solutions/manage" },
      { label: "IoT & Smart Technology", href: "/solutions/iot" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Development", href: "/services" },
      { label: "Cloud & Infrastructure", href: "/services" },
      { label: "Automation", href: "/services" },
      { label: "Cybersecurity", href: "/services" },
      { label: "Managed IT Services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Approach", href: "/open-source" },
      { label: "Talent Network", href: "/talent-network" },
      { label: "Careers", href: "/talent-network" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border px-6 py-16">
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(circle, var(--color-lime) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <Image src="/logo-mark.svg" alt="" width={32} height={32} className="h-8 w-8" />
              <span className="font-display text-[15px] font-semibold text-ink">
                CVA Technologies
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-ink-muted">
              IT Solutions. Built Differently.
              <br />
              Your Problem. Our Solution.
            </p>
            <button
              onClick={() => openContactModal()}
              className="mt-4 text-sm text-lime hover:underline"
            >
              Start a conversation →
            </button>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-mono text-xs tracking-widest text-ink-faint">
                {col.title.toUpperCase()}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} CVA Technologies. All rights reserved.</span>
          <a
            href="mailto:cva.tech.sales@gmail.com"
            className="font-mono transition-colors hover:text-ink-muted"
          >
            cva.tech.sales@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
