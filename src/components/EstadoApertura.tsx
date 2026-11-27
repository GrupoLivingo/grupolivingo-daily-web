"use client";

import { useSyncExternalStore } from "react";

function horaMadrid() {
  const parts = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    hour: "numeric",
    minute: "numeric",
    weekday: "short",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const dia = get("weekday");
  return { finde: dia.startsWith("sáb") || dia.startsWith("dom"), h: Number(get("hour")) + Number(get("minute")) / 60 };
}

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

function fmt(h: number) {
  const m = Math.round((h % 1) * 60);
  return `${Math.floor(h)}:${String(m).padStart(2, "0")}`;
}

export function EstadoApertura({ apertura }: { apertura: [number, number] }) {
  // En el servidor no sabemos la hora del visitante: no mostramos nada hasta hidratar.
  const estado = useSyncExternalStore(
    subscribe,
    () => {
      const { finde, h } = horaMadrid();
      return !finde && h >= apertura[0] && h < apertura[1] ? "abierto" : "cerrado";
    },
    () => null,
  );
  if (!estado) return null;
  return (
    <p className={`estado estado-${estado}`}>
      <span className="estado-dot" aria-hidden="true" />
      {estado === "abierto" ? `Abierto ahora · hasta las ${fmt(apertura[1])}` : `Cerrado ahora · abre a las ${fmt(apertura[0])} (L-V)`}
    </p>
  );
}
