# daily · Coworking en Madrid

Web de la marca **daily**: landing con sedes, planes, servicios, FAQ y formulario para reservar visita, más una página por sede (`/sedes/[slug]`).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

Requiere Node 22+. Hecho con Next.js 16 (App Router) y CSS propio, sin dependencias extra.

## Dónde cambiar cosas

- **Contenido** (sedes, precios, servicios, FAQ): `src/lib/data.ts` — ahora mismo es contenido de ejemplo.
- **Colores y tipografía**: variables al principio de `src/app/globals.css` (crema `#f8f4ee`, tinta `#1a1c1e`, naranja `#ff6a1a`).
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
- **Formulario de visita**: `src/app/actions.ts` valida los datos y por ahora solo los registra en el log del servidor. Pendiente conectarlo a email/CRM/base de datos.
