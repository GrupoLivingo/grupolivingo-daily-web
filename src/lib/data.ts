// Contenido de ejemplo. Sustituir por datos reales de daily.

export type Sede = {
  slug: string;
  nombre: string;
  barrio: string;
  direccion: string;
  metro: string;
  resumen: string;
  descripcion: string;
  puestos: number;
  salas: number;
  metros: number;
  horario: string;
  destacados: string[];
  tono: "naranja" | "tinta" | "arena" | "salvia";
  fotos: { src: string; alt: string }[];
};

export const sedes: Sede[] = [
  {
    slug: "chamberi",
    nombre: "daily Chamberí",
    barrio: "Chamberí",
    direccion: "Calle de Santa Engracia 54, 28010 Madrid",
    metro: "Iglesia (L1) · Alonso Martínez (L4, L5, L10)",
    resumen: "Edificio clásico rehabilitado, techos altos y mucha luz natural.",
    descripcion:
      "Nuestra sede más tranquila. Tres plantas de un edificio de 1920 con suelos de madera originales, una terraza interior para llamadas y una cocina abierta donde se cruza la comunidad cada mañana.",
    puestos: 120,
    salas: 6,
    metros: 1400,
    horario: "Lunes a viernes 7:30–21:00 · Acceso 24/7 para residentes",
    destacados: ["Terraza interior", "Cabinas de llamada", "Zona silenciosa", "Duchas"],
    tono: "arena",
    fotos: [
      { src: "/fotos/chamberi-1.jpg", alt: "Zona de descanso luminosa con butacas blancas y lámpara de pie" },
      { src: "/fotos/chamberi-2.jpg", alt: "Despacho con pared verde, escritorio de madera y plantas" },
      { src: "/fotos/chamberi-3.jpg", alt: "Puestos de trabajo junto a un gran ventanal con plantas" },
    ],
  },
  {
    slug: "malasana",
    nombre: "daily Malasaña",
    barrio: "Malasaña",
    direccion: "Calle de San Bernardo 89, 28015 Madrid",
    metro: "San Bernardo (L2, L4) · Noviciado (L2)",
    resumen: "Planta diáfana, ambiente creativo y eventos cada semana.",
    descripcion:
      "Pensado para equipos creativos y gente que trabaja mejor rodeada de movimiento. Estudio de podcast, sala de eventos para 80 personas y el mejor café de especialidad del barrio en la planta baja.",
    puestos: 90,
    salas: 4,
    metros: 1100,
    horario: "Lunes a viernes 8:00–22:00 · Acceso 24/7 para residentes",
    destacados: ["Estudio de podcast", "Sala de eventos", "Café de especialidad", "Pet friendly"],
    tono: "naranja",
    fotos: [
      { src: "/fotos/malasana-1.jpg", alt: "Sala diáfana con mesas compartidas y guirnaldas de luces" },
      { src: "/fotos/malasana-2.jpg", alt: "Dos personas charlando con el portátil en la zona de café" },
      { src: "/fotos/malasana-3.jpg", alt: "Loft con paredes de ladrillo, lámparas industriales y escalera" },
    ],
  },
  {
    slug: "castellana",
    nombre: "daily Castellana",
    barrio: "Castellana",
    direccion: "Paseo de la Castellana 141, 28046 Madrid",
    metro: "Cuzco (L10) · Santiago Bernabéu (L10)",
    resumen: "Oficinas privadas y salas de reuniones en el eje financiero.",
    descripcion:
      "Planta 12 con vistas a la Castellana. Ideal para equipos que reciben clientes: recepción con atención personalizada, salas equipadas con videoconferencia y oficinas privadas de 2 a 20 personas.",
    puestos: 160,
    salas: 10,
    metros: 2000,
    horario: "Lunes a viernes 7:00–21:00 · Acceso 24/7 para residentes",
    destacados: ["Vistas panorámicas", "Recepción", "Oficinas privadas", "Parking"],
    tono: "tinta",
    fotos: [
      { src: "/fotos/castellana-1.jpg", alt: "Sala de reuniones con mesa de madera y vistas a la ciudad" },
      { src: "/fotos/castellana-2.jpg", alt: "Puestos de trabajo frente a ventanales con vistas panorámicas" },
      { src: "/fotos/castellana-3.jpg", alt: "Sala de juntas acristalada con mesa larga" },
    ],
  },
  {
    slug: "lavapies",
    nombre: "daily Lavapiés",
    barrio: "Lavapiés",
    direccion: "Calle de Argumosa 21, 28012 Madrid",
    metro: "Lavapiés (L3) · Atocha (L1)",
    resumen: "Patio con plantas, comunidad cercana y precios más ajustados.",
    descripcion:
      "Una antigua corrala convertida en espacio de trabajo alrededor de un patio lleno de verde. Comunidad pequeña, ritmo pausado y la tarifa más accesible de daily.",
    puestos: 60,
    salas: 3,
    metros: 750,
    horario: "Lunes a viernes 8:00–20:00",
    destacados: ["Patio verde", "Bicicletero", "Biblioteca", "Comunidad pequeña"],
    tono: "salvia",
    fotos: [
      { src: "/fotos/lavapies-1.jpg", alt: "Espacio de trabajo con suelo de madera y muchas plantas" },
      { src: "/fotos/lavapies-2.jpg", alt: "Sala con alfombra, bombillas colgantes y mesas de trabajo" },
      { src: "/fotos/lavapies-3.jpg", alt: "Grupo de personas trabajando en una mesa comunitaria" },
    ],
  },
];

export type Plan = {
  nombre: string;
  precio: number;
  unidad: string;
  descripcion: string;
  incluye: string[];
  destacado?: boolean;
};

export const planes: Plan[] = [
  {
    nombre: "Day Pass",
    precio: 18,
    unidad: "día",
    descripcion: "Para venir cuando te apetezca, sin compromiso.",
    incluye: ["Puesto flexible de 8:00 a 20:00", "Café y té ilimitados", "Wifi de fibra 1 Gb", "Válido en cualquier sede"],
  },
  {
    nombre: "Flex",
    precio: 189,
    unidad: "mes",
    descripcion: "Puesto flexible todos los días, en todas las sedes.",
    incluye: [
      "Acceso ilimitado en horario",
      "4 h/mes de sala de reuniones",
      "Taquilla personal",
      "Eventos de comunidad",
    ],
    destacado: true,
  },
  {
    nombre: "Fijo",
    precio: 259,
    unidad: "mes",
    descripcion: "Tu mesa, tu silla, tu sitio. Siempre listo.",
    incluye: [
      "Puesto fijo con cajonera",
      "Acceso 24/7",
      "8 h/mes de sala de reuniones",
      "Domiciliación fiscal",
    ],
  },
  {
    nombre: "Oficina privada",
    precio: 690,
    unidad: "mes",
    descripcion: "Espacio cerrado para equipos de 2 a 20 personas.",
    incluye: [
      "Desde 2 personas",
      "Mobiliario a medida",
      "Salas de reuniones incluidas",
      "Gestión de correo y visitas",
    ],
  },
];

export const servicios = [
  { titulo: "Wifi de fibra", texto: "1 Gb simétrico y red privada para cada equipo." },
  { titulo: "Café de verdad", texto: "Café de especialidad, té y fruta fresca cada día." },
  { titulo: "Salas de reuniones", texto: "Reserva por horas desde la app, con pantalla y videollamada." },
  { titulo: "Cabinas de llamada", texto: "Insonorizadas, para llamadas sin molestar ni ser molestado." },
  { titulo: "Comunidad", texto: "Desayunos, charlas y afterworks para conocer a quien trabaja al lado." },
  { titulo: "Domiciliación", texto: "Dirección fiscal y gestión de correo y paquetería." },
];

export const faqs = [
  {
    pregunta: "¿Puedo probar antes de contratar?",
    respuesta:
      "Sí. Reserva una visita y te invitamos a un día de prueba gratis en la sede que elijas.",
  },
  {
    pregunta: "¿Hay permanencia?",
    respuesta:
      "No. Los planes Flex y Fijo son mensuales y puedes cancelar con 15 días de preaviso. Las oficinas privadas tienen un mínimo de 3 meses.",
  },
  {
    pregunta: "¿Puedo usar todas las sedes?",
    respuesta:
      "Con Day Pass y Flex puedes trabajar en cualquier sede de daily. El plan Fijo y las oficinas privadas se asignan a una sede, pero tienes acceso libre al resto en horario.",
  },
  {
    pregunta: "¿Emitís factura?",
    respuesta: "Sí, todas las tarifas se facturan con IVA y puedes deducirlas como gasto de actividad.",
  },
  {
    pregunta: "¿Se puede ir con perro?",
    respuesta: "En daily Malasaña sí. En el resto de sedes, de momento, no.",
  },
];

export function getSede(slug: string) {
  return sedes.find((s) => s.slug === slug);
}
