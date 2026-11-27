"use server";

import { sedes, tiposEspacio } from "@/lib/data";

export type VisitaState = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<"nombre" | "email" | "sede" | "tipo" | "fecha", string>>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function solicitarVisita(_prev: VisitaState, formData: FormData): Promise<VisitaState> {
  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const telefono = String(formData.get("telefono") ?? "").trim();
  const sede = String(formData.get("sede") ?? "");
  const tipo = String(formData.get("tipo") ?? "");
  const fecha = String(formData.get("fecha") ?? "");
  const mensaje = String(formData.get("mensaje") ?? "").trim();

  const errors: VisitaState["errors"] = {};
  if (nombre.length < 2) errors.nombre = "Dinos cómo te llamas.";
  if (!EMAIL_RE.test(email)) errors.email = "Revisa el email.";
  if (sede !== "cualquiera" && !sedes.some((s) => s.slug === sede)) errors.sede = "Elige una sede.";
  if (!tiposEspacio.some((t) => t.id === tipo)) errors.tipo = "Elige qué buscas.";
  if (fecha) {
    const d = new Date(fecha + "T12:00:00");
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    if (Number.isNaN(d.getTime()) || d < hoy) errors.fecha = "Elige una fecha a partir de hoy.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Hay algún dato por revisar.", errors };
  }

  // TODO: enviar a CRM / email / base de datos. De momento se registra en el log del servidor.
  console.log("[daily] Nueva solicitud de visita", {
    nombre,
    email,
    telefono,
    sede,
    tipo,
    fecha,
    mensaje: mensaje.slice(0, 1000),
  });

  return {
    ok: true,
    message: `¡Gracias, ${nombre.split(" ")[0]}! Te escribimos en menos de 24 h para confirmar tu visita.`,
  };
}

export type NewsletterState = { ok: boolean; message: string };

export async function suscribirNewsletter(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!EMAIL_RE.test(email)) return { ok: false, message: "Revisa el email." };
  // TODO: conectar con la herramienta de email marketing.
  console.log("[daily] Alta newsletter", { email });
  return { ok: true, message: "¡Listo! Te contaremos los próximos eventos." };
}
