// Iconos de trazo simples (24x24), heredan el color del texto.
const paths: Record<string, string> = {
  wifi: "M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01",
  coffee: "M4 8h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V8ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M12 2v3",
  phone: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM11 18h2",
  users: "M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20M9.5 10.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 20v-1.5a4 4 0 0 0-3-3.9M15.5 3.6a3.5 3.5 0 0 1 0 6.8",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  key: "M15 9a4 4 0 1 1-1.2-2.8M14.8 9.2 21 15.5V19h-3.5v-2h-2v-2h-2",
  seat: "M6 4h12v8H6zM4 12h16v3H4zM7 15v5M17 15v5",
  desk: "M3 10h18M5 10v10M19 10v10M14 10v5h5M8 4h5v6H8z",
  door: "M6 3h10l2 1v17H6zM6 21H4M18 21h2M14 12h.01",
  sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  pin: "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12ZM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  calendar: "M4 5h16v16H4zM4 10h16M9 3v4M15 3v4",
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M6 6l12 12M18 6 6 18",
  leaf: "M5 19C5 10 10 5 20 4c-1 10-6 15-15 15ZM5 19l7-7",
  mic: "M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3ZM6 11a6 6 0 0 0 12 0M12 17v4",
  paw: "M12 20c-3 0-5-1.5-5-3.5S9.5 12 12 12s5 2.5 5 4.5-2 3.5-5 3.5ZM6 11a1.7 2 0 1 0 0-.1M18 11a1.7 2 0 1 0 0-.1M9 7a1.7 2 0 1 0 0-.1M15 7a1.7 2 0 1 0 0-.1",
  car: "M5 16h14M5 16v3M19 16v3M4 16l2-6h12l2 6M7.5 13h.01M16.5 13h.01",
  bike: "M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15l4-7h5l3 7M9 5h3",
  shower: "M4 20V7a3 3 0 0 1 6 0M8 10h6M10 14v.01M13 14v.01M16 14v.01M10 17v.01M13 17v.01M16 17v.01",
  book: "M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z",
  building: "M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4",
  star: "M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z",
  whatsapp: "M4 20l1.3-3.9A8 8 0 1 1 8 19zM9 9c0 3 2.5 6 6 6l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2Z",
  arrow: "M5 12h14M13 6l6 6-6 6",
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 22, className }: { name: IconName | string; size?: number; className?: string }) {
  const d = paths[name] ?? paths.check;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

// Icono para cada servicio destacado de una sede.
export const iconoDestacado: Record<string, IconName> = {
  "Terraza interior": "sun",
  "Cabinas de llamada": "phone",
  "Zona silenciosa": "book",
  Duchas: "shower",
  "Estudio de podcast": "mic",
  "Sala de eventos": "users",
  "Café de especialidad": "coffee",
  "Pet friendly": "paw",
  "Vistas panorámicas": "building",
  Recepción: "key",
  "Oficinas privadas": "door",
  Parking: "car",
  "Patio verde": "leaf",
  Bicicletero: "bike",
  Biblioteca: "book",
  "Comunidad pequeña": "users",
};
