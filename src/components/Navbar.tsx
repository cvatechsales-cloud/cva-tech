"use client";

import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const links = [
  { href: "/#solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/open-source", label: "Open Source" },
  { href: "/talent-network", label: "Talent Network" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-void/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-panel font-mono text-sm font-medium text-lime">
            cv
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink">
            CVA Technologies
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="/#contact"
          className="group hidden items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-medium text-void transition-transform hover:scale-[1.03] md:inline-flex"
        >
          Tell Us Your Problem
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-ink md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-ink-muted"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-medium text-void"
            >
              Tell Us Your Problem
              <ArrowRight size={15} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
