# daily · Coworking en Madrid

Web de la marca **daily**. La portada incluye: franja de promoción, buscador (sede, tipo de espacio y fecha), logos de empresas, tipos de espacio, sedes, cifras, planes con pago mensual/anual y tabla comparativa, oficina virtual, salas de reuniones por horas, sección para empresas, servicios, agenda de eventos, opiniones, FAQ y formulario de visita. Cada sede tiene su página (`/sedes/[slug]`) con galería, indicador de "Abierto ahora", mapa, planes y salas con precio por hora.

Extras: botón flotante de WhatsApp, barra fija de "Llamar / Reservar visita" y menú desplegable en móvil, y suscripción a la newsletter en el pie.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Requiere Node 22+. Hecho con Next.js 16 (App Router) y CSS propio, sin dependencias extra.

## Dónde cambiar cosas

- **Contenido** (sedes, precios, salas, eventos, opiniones, cifras, logos, promoción, FAQ, datos de contacto y número de WhatsApp): todo en `src/lib/data.ts`. **Ahora mismo es contenido de ejemplo**, incluidas las opiniones, la valoración de Google, las cifras y los logos de empresas: hay que sustituirlos por datos reales antes del lanzamiento.
- **Colores y tipografía**: variables al principio de `src/app/globals.css`. Paleta Cobalto: blanco roto `#F5F3EF`, tinta `#15171C`, cobalto `#2F55E6` (acento), niebla `#DCE2F2` (apoyo). Para cambiar el acento basta con tocar las variables `--accent*`.
- **Fotos de las sedes**: en `public/fotos/` (3 por sede, 1600×1200) y listadas en el campo `fotos` de cada sede en `src/lib/data.ts`. Para cambiarlas, sustituye los archivos manteniendo el nombre o cambia la ruta y el texto alternativo en `data.ts`.

### Créditos de las fotos

Fotos de ejemplo de [Unsplash](https://unsplash.com) (licencia Unsplash: uso comercial gratuito, sin atribución obligatoria). **No son de espacios de daily**; sustituir por fotografía propia antes del lanzamiento. Origen (`https://unsplash.com/photos/<id>` o `images.unsplash.com/photo-<id>`):

| Archivo | Foto Unsplash |
| --- | --- |
| chamberi-1 | photo-1524758631624-e2822e304c36 |
| chamberi-2 | photo-1600494603989-9650cf6ddd3d |
| chamberi-3 | photo-1497215728101-856f4ea42174 |
| malasana-1 | photo-1527192491265-7e15c55b1ed2 |
| malasana-2 | photo-1523908511403-7fc7b25592f4 |
| malasana-3 | photo-1559136555-9303baea8ebd |
| castellana-1 | photo-1517502884422-41eaead166d4 |
| castellana-2 | photo-1564069114553-7215e1ff1890 |
| castellana-3 | photo-1462826303086-329426d1aef5 |
| lavapies-1 | photo-1604328698692-f76ea9498e76 |
| lavapies-2 | photo-1600508774634-4e11d34730e2 |
| lavapies-3 | photo-1568992687947-868a62a9f521 |
- **Formulario de visita y newsletter**: `src/app/actions.ts` valida los datos y por ahora solo los registra en el log del servidor. Pendiente conectarlos a email/CRM/base de datos.
- **Relleno automático del formulario**: el buscador, los planes, las salas y los botones de las sedes rellenan el formulario de visita con `prefillVisita()` (`src/lib/prefill.ts`).
