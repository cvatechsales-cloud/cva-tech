import { conversations } from "@/lib/data";

export default function SpeakIT() {
  return (
    <section className="border-t border-border bg-panel/40 px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          You Don&apos;t Need To Speak IT.
        </h2>
        <p className="mt-4 text-ink-muted">
          Tell us what you&apos;re trying to achieve. We&apos;ll figure out
          the technology.
        </p>

        <div className="mx-auto mt-10 max-w-lg space-y-3 text-left">
          {conversations.map((line) => (
            <div
              key={line}
              className="rounded-lg border border-border bg-panel px-4 py-3 font-mono text-sm text-ink-muted"
            >
              &ldquo;{line}&rdquo;
            </div>
          ))}
        </div>

        <p className="mt-10 font-display text-2xl font-semibold text-lime">
          That&apos;s our job.
        </p>
      </div>
    </section>
  );
}
