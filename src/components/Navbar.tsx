"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { openContactModal } from "./ContactModal";

const links = [
  { href: "/", label: "Home" },
  { href: "/#solutions", label: "Solutions" },
  { href: "/services", label: "Services" },
  { href: "/talent-network", label: "Talent Network" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-void/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/logo-mark.svg" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink">
            CVA Technologies
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => openContactModal()}
            className="text-sm text-ink-muted transition-colors hover:text-ink"
          >
            Contact
          </button>
        </nav>

        <button
          onClick={() => openContactModal()}
          className="group hidden items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-medium text-void transition-transform hover:scale-[1.03] lg:inline-flex"
        >
          Tell Us Your Problem
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-ink lg:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border px-6 py-4 lg:hidden">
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
            <button
              onClick={() => {
                setOpen(false);
                openContactModal();
              }}
              className="text-left text-sm text-ink-muted"
            >
              Contact
            </button>
            <button
              onClick={() => {
                setOpen(false);
                openContactModal();
              }}
              className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-medium text-void"
            >
              Tell Us Your Problem
              <ArrowRight size={15} />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
