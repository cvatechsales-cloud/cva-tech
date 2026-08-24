import SiteChrome from "@/components/SiteChrome";
import SectionLabel from "@/components/SectionLabel";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "About — CVA Technologies",
  description: "Why CVA Technologies exists and how its lean delivery model works.",
};

export default function AboutPage() {
  return (
    <SiteChrome>
      <section className="border-b border-border bg-grid px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <SectionLabel tag="ABOUT">Why we exist</SectionLabel>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            We believe technology should be accessible.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            A small business should have access to the same quality of
            technology thinking as a large enterprise — without having to
            pay like one.
          </p>
        </div>
      </section>

      <section className="border-b border-border px-6 py-16">
        <div className="mx-auto max-w-3xl space-y-6 text-ink-muted">
          <p>
            Traditional IT companies carry large offices, large permanent
            teams and significant overhead. That overhead ends up in the
            invoice, whether or not it made the work any better.
          </p>
          <p>
            CVA runs leaner. We combine experienced technical direction and
            solution architecture with open-source technologies, cloud
            platforms, automation and a network of talented students,
            graduates and freelance specialists — assembled around each
            project rather than kept on permanent standby.
          </p>
          <p>
            You pay for the solution. CVA provides the architecture,
            technical direction, project management, quality control and
            security oversight that keeps that lean model reliable.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-panel/40 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-mono text-xs tracking-widest text-ink-faint">
            HOW WE WORK
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { title: "Scope it honestly", body: "We tell you what a project actually needs — not the biggest package we can sell." },
              { title: "Build with the right team", body: "Architecture and direction from CVA, delivery from the right mix of specialists for the job." },
              { title: "Stay accountable", body: "CVA owns quality, security and the client relationship end to end." },
            ].map((v) => (
              <div key={v.title} className="rounded-xl border border-border bg-panel p-5">
                <h3 className="font-display text-base font-medium text-ink">{v.title}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="text-ink-muted">
            Got a technology problem you&apos;re not sure how to describe?
          </p>
          <Link
            href="/#contact"
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            Start a Conversation
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}
