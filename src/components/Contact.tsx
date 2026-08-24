"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import SectionLabel from "./SectionLabel";

const categories = [
  "Build",
  "Automate",
  "Infrastructure",
  "Security",
  "IoT",
  "Managed IT",
  "Website / Domain",
  "Something else",
  "I don't know",
];

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [category, setCategory] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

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
      budget: data.get("budget"),
      timeline: data.get("timeline"),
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
      setCategory(null);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <section id="contact" className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-lime/40 bg-lime/10">
            <Check size={22} className="text-lime" />
          </div>
          <h2 className="mt-6 font-display text-2xl font-semibold text-ink">
            Message sent.
          </h2>
          <p className="mt-2 text-ink-muted">
            We&apos;ll get back to you shortly.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="mt-6 text-sm text-lime hover:underline"
          >
            Send another message
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionLabel tag="TALK TO US">No wrong-sized problem</SectionLabel>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Don&apos;t know what you need?
        </h2>
        <p className="mt-2 font-display text-xl text-lime">
          That&apos;s our job.
        </p>
        <p className="mt-3 max-w-lg text-ink-muted">
          Tell us what&apos;s happening in your business and we&apos;ll help
          figure out the solution.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid gap-5 rounded-xl border border-border bg-panel p-6 sm:grid-cols-2 sm:p-8"
        >
          <Field label="Name" name="name" required />
          <Field label="Company" name="company" />
          <Field label="Email" name="email" type="email" required />
          <Field label="Phone" name="phone" type="tel" optional />

          <div className="sm:col-span-2">
            <label className="mb-2 block text-xs font-medium tracking-wide text-ink-muted">
              What do you need help with?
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

          <Field label="Budget range" name="budget" optional />
          <Field label="Timeline" name="timeline" optional />

          <div className="sm:col-span-2">
            <label className="mb-2 block text-xs font-medium tracking-wide text-ink-muted">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              required
              className="w-full rounded-lg border border-border-strong bg-void px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-lime"
              placeholder="What's going on?"
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-red-400 sm:col-span-2">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100 sm:col-span-2"
          >
            {status === "sending" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Start a Conversation
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  optional,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  optional?: boolean;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-medium tracking-wide text-ink-muted"
      >
        {label}
        {optional && <span className="text-ink-faint"> — optional</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-border-strong bg-void px-4 py-2.5 text-sm text-ink outline-none focus:border-lime"
      />
    </div>
  );
}
