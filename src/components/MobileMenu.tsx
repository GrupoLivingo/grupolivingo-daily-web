"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  ["/#sedes", "Sedes"],
  ["/#planes", "Planes"],
  ["/#salas", "Salas de reuniones"],
  ["/#empresas", "Para empresas"],
  ["/#comunidad", "Comunidad"],
  ["/#faq", "Preguntas frecuentes"],
] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-menu">
      <button
        className="burger"
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span />
      </button>
      {open && (
        <nav id="menu-movil" className="mobile-menu-panel" aria-label="Menú">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/#visita" className="btn btn-orange" onClick={() => setOpen(false)}>Reservar visita</Link>
        </nav>
      )}
    </div>
  );
}
