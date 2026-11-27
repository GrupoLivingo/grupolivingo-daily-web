"use client";

import { useState } from "react";
import { prefillVisita } from "@/lib/prefill";
import { tiposEspacio, type Sede } from "@/lib/data";

export function Buscador({ sedes }: { sedes: Pick<Sede, "slug" | "barrio">[] }) {
  const [sede, setSede] = useState("cualquiera");
  const [tipo, setTipo] = useState("flex");
  const [fecha, setFecha] = useState("");

  return (
    <form
      className="buscador"
      onSubmit={(e) => {
        e.preventDefault();
        prefillVisita({ sede, tipo, fecha });
      }}
    >
      <label>
        <span>Sede</span>
        <select value={sede} onChange={(e) => setSede(e.target.value)}>
          <option value="cualquiera">Todas las sedes</option>
          {sedes.map((s) => (
            <option key={s.slug} value={s.slug}>{s.barrio}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Busco</span>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          {tiposEspacio.map((t) => (
            <option key={t.id} value={t.id}>{t.nombre}</option>
          ))}
        </select>
      </label>
      <label>
        <span>Cuándo</span>
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
      </label>
      <button type="submit" className="btn btn-orange">Ver disponibilidad</button>
    </form>
  );
}
