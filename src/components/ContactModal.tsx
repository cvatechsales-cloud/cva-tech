"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Loader2, X } from "lucide-react";

const categories = [
  "Build",
  "Automate",
  "Connect",
  "Secure",
  "Manage",
  "IoT",
  "Something else",
  "I don't know",
];

type Status = "idle" | "sending" | "sent" | "error";

/** Call this from anywhere (buttons, links) to open the modal. */
export function openContactModal(presetCategory?: string) {
  window.dispatchEvent(
    new CustomEvent("cva:open-contact", { detail: { presetCategory } })
  );
}

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    function handler(e: Event) {
      const detail = (e as CustomEvent).detail as
        | { presetCategory?: string }
        | undefined;
      if (detail?.presetCategory) setCategory(detail.presetCategory);
      setOpen(true);
      setStatus("idle");
    }
    window.addEventListener("cva:open-contact", handler);
    return () => window.removeEventListener("cva:open-contact", handler);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      company: data.get("company"),
      email: data.get("email"),
      phone: data.get("phone"),
      message: data.get("message"),
      category,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void/80 p-5 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-border-strong bg-panel p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 text-ink-faint transition-colors hover:text-ink"
        >
          <X size={22} />
        </button>

        {status === "sent" ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-lime/40 bg-lime/10">
              <Check size={22} className="text-lime" />
            </div>
            <h2 className="mt-5 font-display text-xl font-semibold text-ink">
              Message sent.
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              We&apos;ll get back to you shortly.
            </p>
            <button
              onClick={() => setOpen(false)}
              className="mt-6 rounded-full bg-lime px-5 py-2.5 text-sm font-medium text-void"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <span className="font-mono text-[11px] tracking-widest text-lime">
              START A CONVERSATION
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              Tell us what you&apos;re trying to solve.
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              No technical language required. Just tell us what&apos;s happening.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <input
                name="name"
                placeholder="Your name"
                required
                className="w-full rounded-lg border border-border-strong bg-void px-4 py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-lime"
              />
              <input
                name="company"
                placeholder="Company"
                className="w-full rounded-lg border border-border-strong bg-void px-4 py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-lime"
              />
              <input
                name="email"
                type="email"
                placeholder="Email address"
                required
                className="w-full rounded-lg border border-border-strong bg-void px-4 py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-lime"
              />
              <input
                name="phone"
                type="tel"
                placeholder="Phone — optional"
                className="w-full rounded-lg border border-border-strong bg-void px-4 py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-lime"
              />

              <div>
                <label className="mb-2 block text-xs font-medium text-ink-muted">
                  What can CVA help with?
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                        category === c
                          ? "border-lime text-lime"
                          : "border-border-strong text-ink-muted hover:border-lime hover:text-lime"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                name="message"
                rows={4}
                required
                placeholder="Tell us what's happening..."
                className="w-full rounded-lg border border-border-strong bg-void px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-lime"
              />

              {status === "error" && (
                <p className="text-sm text-red-400">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send to CVA
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
