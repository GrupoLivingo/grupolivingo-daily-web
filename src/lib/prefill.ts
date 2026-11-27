// Rellena el formulario de visita desde cualquier punto de la página (buscador, planes, salas…).
export type Prefill = { sede?: string; tipo?: string; fecha?: string };

export const PREFILL_EVENT = "daily:prefill";

export function prefillVisita(values: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail: values }));
  document.getElementById("visita")?.scrollIntoView({ behavior: "smooth" });
}
