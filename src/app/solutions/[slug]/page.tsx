import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import SiteChrome from "@/components/SiteChrome";
import SectionLabel from "@/components/SectionLabel";
import { solutions } from "@/lib/data";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.key }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.key === slug);
  if (!solution) return {};
  return {
    title: `${solution.label} — CVA Technologies`,
    description: solution.intro,
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.key === slug);
  if (!solution) notFound();

  const others = solutions.filter((s) => s.key !== solution.key);

  return (
    <SiteChrome>
      <section className="border-b border-border bg-grid px-6 pb-16 pt-12">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/#solutions"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
          >
            <ArrowLeft size={14} />
            All solutions
          </Link>
          <SectionLabel tag={solution.label}>Solution</SectionLabel>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {solution.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            {solution.intro}
          </p>
          <Link
            href="/#contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            Tell Us What You Need
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      <section className="border-b border-border px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-mono text-xs tracking-widest text-ink-faint">
            WHAT&apos;S INCLUDED
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {solution.itemsDetailed.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-border bg-panel p-5"
              >
                <div className="flex items-center gap-2 font-display text-base font-medium text-ink">
                  <Check size={15} className="text-lime" />
                  {item.name}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.blurb}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {solution.useCases.length > 0 && (
        <section className="border-b border-border bg-panel/40 px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-mono text-xs tracking-widest text-ink-faint">
              IN PRACTICE
            </h2>
            <div className="mt-6 space-y-3">
              {solution.useCases.map((u) => (
                <p
                  key={u}
                  className="rounded-lg border border-border bg-panel px-5 py-4 text-sm leading-relaxed text-ink-muted"
                >
                  {u}
                </p>
              ))}
            </div>
            <p className="mt-4 font-mono text-xs text-ink-faint">
              Illustrative examples — case studies from real CVA projects
              will replace these as they&apos;re completed.
            </p>
          </div>
        </section>
      )}

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-mono text-xs tracking-widest text-ink-faint">
            OTHER SOLUTIONS
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link
                key={o.key}
                href={`/solutions/${o.key}`}
                className="rounded-full border border-border-strong px-4 py-2 text-sm text-ink-muted transition-colors hover:border-lime hover:text-lime"
              >
                {o.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
