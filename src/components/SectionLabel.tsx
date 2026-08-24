export default function SectionLabel({
  tag,
  children,
  center,
}: {
  tag: string;
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={`mb-4 flex items-center gap-3 ${center ? "justify-center" : ""}`}
    >
      <span className="rounded border border-border-strong bg-panel px-2 py-0.5 font-mono text-[11px] tracking-widest text-lime">
        {tag}
      </span>
      <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
        {children}
      </span>
    </div>
  );
}
