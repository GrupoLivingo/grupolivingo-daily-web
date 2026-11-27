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
- **Imágenes de las sedes**: `src/components/SedeVisual.tsx` dibuja ilustraciones de placeholder; sustituir por fotos reales con `next/image`.
- **Formulario de visita**: `src/app/actions.ts` valida los datos y por ahora solo los registra en el log del servidor. Pendiente conectarlo a email/CRM/base de datos.
