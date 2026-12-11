# Diseños y Texturas — web one-page

Next.js (App Router) + TypeScript + Tailwind CSS.

```bash
npm install
npm run dev          # desarrollo en http://localhost:3000
npm run build        # build de producción
npm run check:telas  # verifica que existan los 77 archivos de telas
```

## Medios

Todo va en `public/media/` con los nombres de la tabla de medios (sección 6 de la especificación):

- `logo-isotipo.png`: isotipo real (401×401, fondo blanco).
- `telas/*.jpg`: las 77 muestras reales (`npm run check:telas` lista las que faltan).
- Ambientes y videos: `hero-cortinas.jpg/.mp4`, `hero-cortinas-mobile.jpg/.mp4`, `sistema-*.jpg`,
  `sistema-motorizada.mp4`, `asesoramiento.jpg`, `detalle-confeccion.jpg`, `trabajo-*.jpg`, `instalacion.jpg`.

Si un archivo falta, `<Media>` muestra un placeholder con su ID y su proporción. La detección es en build
(`lib/media.ts`), así que **después de agregar medios hay que volver a correr `npm run build`**.

## Pendientes de contenido

Placeholders marcados entre corchetes: partidos y barrios, años de trayectoria, cifra "[+500]",
costo/zonas de visita, plazo de confección, nombres de los testimonios y fotos reales de trabajos.
Definí `NEXT_PUBLIC_SITE_URL` con el dominio final para que Open Graph y JSON-LD usen URLs absolutas.
