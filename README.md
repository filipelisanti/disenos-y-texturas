# Diseños y Texturas — Sitio web

Sitio web one-page de **Diseños y Texturas — Cortinas Técnicas · Decoración de interiores**, una empresa que asesora, confecciona a medida e instala cortinas técnicas y de tela en Zona Sur del Gran Buenos Aires y CABA.

El objetivo del sitio es que quien entra entienda rápido qué sistemas de cortinas existen, vea telas y trabajos reales, y pida un presupuesto sin cargo por WhatsApp en pocos clics.

Para ver la web accede al siguiente link ---> https://disenos-y-texturas.vercel.app/
## Dirección visual

Estética editorial de revista de interiorismo, con la luz como protagonista: fotos grandes de ambientes, titulares en **Fraunces**, texto en **Manrope** y una paleta cálida tipo lino. El ámbar de la marca (#FFB200) es el único color fuerte y se reserva para las llamadas a la acción.

Tres recursos visuales se repiten en todo el sitio:
- **Panel inclinado:** una máscara de paralelogramo suave derivada del isotipo de la marca, en las imágenes destacadas.
- **Barra de luz:** un degradé que ordena los sistemas de cortinas de más luz a menos luz (tamiza, filtra, oscurece).
- **Rayos de luz:** un overlay sutil de franjas, como luz pasando por lamas, sobre el hero y la sección de opiniones.

## Secciones

1. **Inicio:** video de fondo (distinto en desktop y mobile) y acceso directo a WhatsApp.
2. **Productos:** los 7 sistemas (orientales, rollers, screen, verticales, venecianas, blackout y motorizadas) y un explorador con 19 colecciones de telas y sus muestras reales.
3. **Nosotros:** cómo trabaja la empresa y sus pilares.
4. **Nuestros trabajos:** galería de ambientes con lightbox.
5. **Cómo trabajamos:** el proceso en 5 pasos, del primer mensaje a la instalación.
6. **Opiniones:** testimonios de clientes.
7. **Contacto:** formulario que arma la consulta y la abre en WhatsApp, listo para enviar.

## Características técnicas

- **Stack:** Next.js (App Router), TypeScript y Tailwind CSS. Sin otras dependencias de UI, salvo los íconos de `lucide-react`.
- **Contenido separado del código:** sistemas, telas, trabajos, pasos y opiniones viven en `data/`, así se editan sin tocar componentes.
- **Medios con respaldo:** si falta una imagen o un video, se muestra un placeholder del mismo tamaño con su ID, y el diseño no se rompe.
- **Accesibilidad:** contraste AA, navegación completa por teclado (pestañas, menú mobile, lightbox y formulario) y respeto de la preferencia de movimiento reducido. Puntaje 100 en accesibilidad en Lighthouse.
- **SEO:** metadatos, Open Graph y datos estructurados `LocalBusiness`.
- **Responsive:** diseñado para 1440, 1024, 768 y 375 px, con carruseles táctiles en mobile.

## Uso

    npm install
    npm run dev          # desarrollo en http://localhost:3000
    npm run build        # build de producción
    npm run check:telas  # verifica que existan los 77 archivos de telas

## Estructura

    app/          layout, página y estilos globales (tokens de diseño)
    components/   layout (header, footer), secciones y componentes de UI
    data/         contenido editable del sitio
    lib/          helpers (WhatsApp, detección de medios, hooks)
    public/media/ imágenes, videos, isotipo y muestras de telas
    scripts/      verificación de archivos de telas

## Medios

Todo va en `public/media/` con nombres fijos: `hero-cortinas.*`, `sistema-*.jpg`, `trabajo-*.jpg`, `asesoramiento.jpg`, `detalle-confeccion.jpg`, `instalacion.jpg`, `logo-isotipo.png` y las muestras en `telas/`.

La detección de archivos faltantes se hace en build, así que **después de agregar medios hay que volver a correr `npm run build`**.

Las imágenes de ambientes son ilustrativas y se reemplazarán por fotos reales de instalaciones.

## Pendientes de contenido

Hay textos marcados entre corchetes: partidos y barrios, años de trayectoria, la cifra "[+500]", el costo y las zonas de visita, el plazo de confección y los datos de los testimonios. Faltan además 16 muestras de tela (`npm run check:telas` las lista).

Definir `NEXT_PUBLIC_SITE_URL` con el dominio final para que Open Graph y los datos estructurados usen URLs absolutas.
