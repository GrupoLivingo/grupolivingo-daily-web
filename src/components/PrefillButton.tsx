"use client";

import { prefillVisita, type Prefill } from "@/lib/prefill";

export function PrefillButton({ values, className, children }: { values: Prefill; className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#visita"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        prefillVisita(values);
      }}
    >
      {children}
    </a>
  );
}
