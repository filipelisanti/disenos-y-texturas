// Imágenes ilustrativas generadas: reemplazar por fotos reales de instalaciones
// manteniendo los mismos nombres de archivo en public/media/.

export type Trabajo = {
  id: string;
  archivo: string;
  ambiente: string;
  detalle: string;
  alt: string;
};

export const trabajos: Trabajo[] = [
  {
    id: "IMG-12",
    archivo: "trabajo-living-gasas.jpg",
    ambiente: "Living",
    detalle: "Gasa de lino Luka · Ivory",
    alt: "Living luminoso con cortinas de gasa de lino color ivory hasta el piso",
  },
  {
    id: "IMG-13",
    archivo: "trabajo-dormitorio-doble.jpg",
    ambiente: "Dormitorio",
    detalle: "Doble cortina: gasa Leonor Arena + blackout Viva Antique",
    alt: "Dormitorio con doble cortina de gasa arena y blackout antique",
  },
  {
    id: "IMG-14",
    archivo: "trabajo-comedor-screen.jpg",
    ambiente: "Comedor",
    detalle: "Roller screen",
    alt: "Comedor con cortinas roller screen que filtran el sol sobre la mesa",
  },
  {
    id: "IMG-15",
    archivo: "trabajo-ventanal-orientales.jpg",
    ambiente: "Ventanal",
    detalle: "Paneles orientales",
    alt: "Ventanal amplio vestido con paneles orientales de tela clara",
  },
  {
    id: "IMG-16",
    archivo: "trabajo-dormitorio-blackout.jpg",
    ambiente: "Dormitorio",
    detalle: "Cortina de tela blackout Juliette · Sand",
    alt: "Dormitorio con cortina de tela blackout Juliette color sand cerrada",
  },
  {
    id: "IMG-17",
    archivo: "trabajo-oficina-verticales.jpg",
    ambiente: "Oficina",
    detalle: "Cortinas verticales",
    alt: "Oficina con cortinas de lamas verticales a lo largo de un ventanal",
  },
];
