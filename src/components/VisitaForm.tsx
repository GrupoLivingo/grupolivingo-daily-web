"use client";

import { useActionState, useEffect, useState } from "react";
import { solicitarVisita, type VisitaState } from "@/app/actions";
import { tiposEspacio, type Sede } from "@/lib/data";
import { PREFILL_EVENT, type Prefill } from "@/lib/prefill";

const initial: VisitaState = { ok: false, message: "" };

export function VisitaForm({ sedes, sedeInicial }: { sedes: Pick<Sede, "slug" | "barrio">[]; sedeInicial?: string }) {
  const [state, action, pending] = useActionState(solicitarVisita, initial);
  const [sede, setSede] = useState(sedeInicial ?? "cualquiera");
  const [tipo, setTipo] = useState<string>("flex");
  const [fecha, setFecha] = useState("");
  const [destacar, setDestacar] = useState(false);

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const v = (e as CustomEvent<Prefill>).detail;
      if (v.sede) setSede(v.sede);
      if (v.tipo) setTipo(v.tipo);
      if (v.fecha !== undefined) setFecha(v.fecha);
      setDestacar(true);
      setTimeout(() => setDestacar(false), 1200);
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  if (state.ok) {
    return (
      <div className="form-success" role="status">
        <span className="logo-dot big" aria-hidden="true" />
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className={`form${destacar ? " form-flash" : ""}`} noValidate>
      <div className="field">
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" autoComplete="name" required aria-invalid={!!state.errors?.nombre} />
        {state.errors?.nombre && <p className="field-error">{state.errors.nombre}</p>}
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!state.errors?.email} />
        {state.errors?.email && <p className="field-error">{state.errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor="tipo">Busco</label>
        <select id="tipo" name="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          {tiposEspacio.map((t) => (
            <option key={t.id} value={t.id}>{t.nombre}</option>
          ))}
        </select>
        {state.errors?.tipo && <p className="field-error">{state.errors.tipo}</p>}
      </div>
      <div className="field">
        <label htmlFor="sede">Sede</label>
        <select id="sede" name="sede" value={sede} onChange={(e) => setSede(e.target.value)}>
          <option value="cualquiera">Aún no lo sé</option>
          {sedes.map((s) => (
            <option key={s.slug} value={s.slug}>{s.barrio}</option>
          ))}
        </select>
        {state.errors?.sede && <p className="field-error">{state.errors.sede}</p>}
      </div>
      <div className="field">
        <label htmlFor="telefono">Teléfono <span className="optional">(opcional)</span></label>
        <input id="telefono" name="telefono" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="fecha">Día preferido <span className="optional">(opcional)</span></label>
        <input id="fecha" name="fecha" type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} aria-invalid={!!state.errors?.fecha} />
        {state.errors?.fecha && <p className="field-error">{state.errors.fecha}</p>}
      </div>
      <div className="field field-full">
        <label htmlFor="mensaje">Cuéntanos algo más <span className="optional">(opcional)</span></label>
        <textarea id="mensaje" name="mensaje" rows={3} placeholder="Somos un equipo de 4, buscamos oficina privada…" />
      </div>
      <div className="field-full form-footer">
        <button type="submit" className="btn btn-orange" disabled={pending}>
          {pending ? "Enviando…" : "Quiero visitarlo"}
        </button>
        {state.message && !state.ok && <p className="field-error" aria-live="polite">{state.message}</p>}
        <p className="form-note">Te respondemos en menos de 24 h. Día de prueba gratis.</p>
      </div>
    </form>
  );
}
