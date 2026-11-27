"use client";

import { useState } from "react";
import { planes, DESCUENTO_ANUAL } from "@/lib/data";
import { PrefillButton } from "./PrefillButton";

export function PlanesSection() {
  const [anual, setAnual] = useState(false);

  return (
    <>
      <div className="toggle" role="radiogroup" aria-label="Periodo de pago">
        <button role="radio" aria-checked={!anual} className={!anual ? "on" : ""} onClick={() => setAnual(false)}>
          Mensual
        </button>
        <button role="radio" aria-checked={anual} className={anual ? "on" : ""} onClick={() => setAnual(true)}>
          Anual <span className="toggle-save">−{Math.round(DESCUENTO_ANUAL * 100)} %</span>
        </button>
      </div>
      <div className="planes-grid">
        {planes.map((p) => {
          const precio = anual && p.anual ? Math.round(p.precio * (1 - DESCUENTO_ANUAL)) : p.precio;
          return (
            <article key={p.id} className={`plan${p.destacado ? " plan-featured" : ""}`}>
              {p.destacado && <span className="badge">El más elegido</span>}
              <h3>{p.nombre}</h3>
              <p className="plan-desc">{p.descripcion}</p>
              <p className="price">
                {p.id === "oficina" && <span className="from">desde </span>}
                {precio}€<span>/{p.unidad}</span>
              </p>
              <p className="price-note">
                {anual && p.anual ? `Pago anual · antes ${p.precio}€` : p.anual ? "Sin permanencia" : "Paga solo los días que vienes"}
              </p>
              <ul>
                {p.incluye.map((i) => <li key={i}>{i}</li>)}
              </ul>
              <PrefillButton values={{ tipo: p.id }} className={`btn ${p.destacado ? "btn-accent" : "btn-dark"} btn-block`}>
                Empezar
              </PrefillButton>
            </article>
          );
        })}
      </div>
    </>
  );
}
