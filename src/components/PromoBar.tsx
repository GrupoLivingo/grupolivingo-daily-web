"use client";

import { useState } from "react";
import Link from "next/link";
import { promo } from "@/lib/data";
import { prefillVisita } from "@/lib/prefill";

export function PromoBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="promo">
      <p>
        <span className="logo-dot" aria-hidden="true" /> {promo.texto}{" "}
        <Link href="/#visita" onClick={(e) => { if (document.getElementById("visita")) { e.preventDefault(); prefillVisita({ tipo: "flex" }); } }}>
          {promo.cta} →
        </Link>
      </p>
      <button aria-label="Cerrar aviso" onClick={() => setOpen(false)}>×</button>
    </div>
  );
}
