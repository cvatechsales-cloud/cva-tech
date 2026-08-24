"use client";

import { useEffect, useState } from "react";

const feed: { role: "problem" | "solution"; text: string }[] = [
  { role: "problem", text: "invoices still done by hand, 8h/week" },
  { role: "solution", text: "→ automated extraction + approval flow" },
  { role: "problem", text: "no visibility on factory line 3" },
  { role: "solution", text: "→ IoT sensors + live dashboard" },
  { role: "problem", text: "IT is whoever answers the phone" },
  { role: "solution", text: "→ managed helpdesk + monitoring" },
];

export default function TerminalPanel() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= feed.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), 550);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <div className="relative rounded-xl border border-border-strong bg-panel shadow-[0_0_60px_-15px_rgba(198,255,61,0.15)]">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        <span className="ml-3 font-mono text-xs text-ink-faint">
          problem-solver.log
        </span>
      </div>
      <div className="min-h-[280px] p-5 font-mono text-[13px] leading-relaxed">
        {feed.slice(0, visible).map((line, i) => (
          <div
            key={i}
            className={
              line.role === "problem"
                ? "text-ink-muted"
                : "mb-3 text-lime"
            }
          >
            {line.role === "problem" ? "> " : ""}
            {line.text}
          </div>
        ))}
        <span className="inline-block h-3.5 w-2 cursor-blink bg-ink-muted align-middle" />
      </div>
    </div>
  );
}
