"use client";

import { ArrowRight } from "lucide-react";
import { openContactModal } from "./ContactModal";

export default function ContactCTAButton({
  label,
  className,
  presetCategory,
}: {
  label: string;
  className?: string;
  presetCategory?: string;
}) {
  return (
    <button
      onClick={() => openContactModal(presetCategory)}
      className={
        className ??
        "group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
      }
    >
      {label}
      <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}
