"use client";

import { useActionState } from "react";
import { suscribirNewsletter, type NewsletterState } from "@/app/actions";

const initial: NewsletterState = { ok: false, message: "" };

export function Newsletter() {
  const [state, action, pending] = useActionState(suscribirNewsletter, initial);
  if (state.ok) return <p className="newsletter-ok" role="status">{state.message}</p>;
  return (
    <form action={action} className="newsletter" noValidate>
      <label htmlFor="nl-email" className="sr-only">Tu email</label>
      <input id="nl-email" name="email" type="email" placeholder="tu@email.com" autoComplete="email" required />
      <button className="btn btn-accent btn-sm" disabled={pending}>{pending ? "…" : "Apuntarme"}</button>
      {state.message && <p className="field-error" aria-live="polite">{state.message}</p>}
    </form>
  );
}
