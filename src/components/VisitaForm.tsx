"use client";

import { useActionState } from "react";
import { solicitarVisita, type VisitaState } from "@/app/actions";
import type { Sede } from "@/lib/data";

const initial: VisitaState = { ok: false, message: "" };

export function VisitaForm({ sedes, sedeInicial }: { sedes: Pick<Sede, "slug" | "barrio">[]; sedeInicial?: string }) {
  const [state, action, pending] = useActionState(solicitarVisita, initial);

  if (state.ok) {
    return (
      <div className="form-success" role="status">
        <span className="logo-dot big" aria-hidden="true" />
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="form" noValidate>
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
        <label htmlFor="telefono">Teléfono <span className="optional">(opcional)</span></label>
        <input id="telefono" name="telefono" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="sede">Sede</label>
        <select id="sede" name="sede" defaultValue={sedeInicial ?? "cualquiera"}>
          <option value="cualquiera">Aún no lo sé</option>
          {sedes.map((s) => (
            <option key={s.slug} value={s.slug}>{s.barrio}</option>
          ))}
        </select>
        {state.errors?.sede && <p className="field-error">{state.errors.sede}</p>}
      </div>
      <div className="field">
        <label htmlFor="fecha">Día preferido <span className="optional">(opcional)</span></label>
        <input id="fecha" name="fecha" type="date" aria-invalid={!!state.errors?.fecha} />
        {state.errors?.fecha && <p className="field-error">{state.errors.fecha}</p>}
      </div>
      <div className="field field-full">
        <label htmlFor="mensaje">¿Qué buscas? <span className="optional">(opcional)</span></label>
        <textarea id="mensaje" name="mensaje" rows={3} placeholder="Somos un equipo de 4, buscamos oficina privada…" />
      </div>
      <div className="field-full form-footer">
        <button type="submit" className="btn btn-orange" disabled={pending}>
          {pending ? "Enviando…" : "Quiero visitarlo"}
        </button>
        {state.message && !state.ok && <p className="field-error" aria-live="polite">{state.message}</p>}
        <p className="form-note">Te invitamos a un día de prueba gratis.</p>
      </div>
    </form>
  );
}
