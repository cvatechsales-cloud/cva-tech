"use client";

import { ArrowRight } from "lucide-react";
import { openContactModal } from "./ContactModal";

export default function FinalCTA() {
  return (
    <section className="px-6 py-20 text-center">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Got a problem?
        </h2>
        <p className="mt-2 font-display text-4xl font-semibold tracking-tight text-lime sm:text-5xl">
          Good.
        </p>
        <p className="mt-4 text-lg text-ink-muted">
          Let&apos;s build something. Tell us what you&apos;re trying to
          achieve.
        </p>
        <button
          onClick={() => openContactModal()}
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
        >
          Start a Conversation
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
        <p className="mt-6 text-sm text-ink-faint">
          Small business. Growing business. Enterprise. Startup. Student
          project. Crazy idea.{" "}
          <span className="text-ink-muted">We&apos;re interested.</span>
        </p>
      </div>
    </section>
  );
}
