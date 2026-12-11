export type TonoLuz = "tamiza" | "filtra" | "regulable" | "oscurece" | "mixto";

export type Sistema = {
  id: string;
  nombre: string;
  luz: string;
  tono: TonoLuz;
  descripcion: string;
  idealPara: string;
  imagen: { id: string; archivo: string; alt: string };
  video?: { id: string; archivo: string };
};

/** Orden: de más luz a menos luz, alineado con la barra de luz. */
export const sistemas: Sistema[] = [
  {
    id: "orientales",
    nombre: "Orientales",
    luz: "Tamiza o filtra",
    tono: "tamiza",
    descripcion: "Paneles de tela planos que se deslizan en un riel. Ideales para ventanales y puertas balcón.",
    idealPara: "Livings, ventanales",
    imagen: { id: "IMG-07", archivo: "sistema-orientales.jpg", alt: "Paneles orientales de tela clara sobre una puerta balcón de vidrio" },
  },
  {
    id: "rollers",
    nombre: "Rollers",
    luz: "Según la tela",
    tono: "mixto",
    descripcion: "Tela lisa que se enrolla en un tubo superior: la opción más limpia y versátil.",
    idealPara: "Cualquier ventana",
    imagen: { id: "IMG-03", archivo: "sistema-rollers.jpg", alt: "Cortina roller lisa a media altura en una ventana" },
  },
  {
    id: "screen",
    nombre: "Screen",
    luz: "Filtra",
    tono: "filtra",
    descripcion: "Tela técnica microperforada: frena el sol y el calor y deja ver hacia afuera.",
    idealPara: "Livings, oficinas, home office",
    imagen: { id: "IMG-05", archivo: "sistema-screen.jpg", alt: "Roller screen que filtra el sol y deja ver el exterior" },
  },
  {
    id: "verticales",
    nombre: "Verticales",
    luz: "Regulable",
    tono: "regulable",
    descripcion: "Lamas de tela de unos 9 cm que giran para dirigir la luz donde la necesitás.",
    idealPara: "Ventanales, oficinas",
    imagen: { id: "IMG-06", archivo: "sistema-verticales.jpg", alt: "Cortina de lamas verticales de tela entreabiertas" },
  },
  {
    id: "venecianas",
    nombre: "Venecianas",
    luz: "Regulable",
    tono: "regulable",
    descripcion: "Lamas horizontales de aluminio o madera que regulan la luz en franjas.",
    idealPara: "Cocinas, baños, escritorios",
    imagen: { id: "IMG-08", archivo: "sistema-venecianas.jpg", alt: "Cortina veneciana de lamas horizontales con franjas de luz" },
  },
  {
    id: "blackout",
    nombre: "Blackout",
    luz: "Oscurece",
    tono: "oscurece",
    descripcion: "Oscurecimiento total para dormir o proyectar con la luz que vos decidís.",
    idealPara: "Dormitorios, salas de TV",
    imagen: { id: "IMG-04", archivo: "sistema-blackout.jpg", alt: "Dormitorio en penumbra con cortina roller blackout baja" },
  },
  {
    id: "motorizadas",
    nombre: "Motorizadas",
    luz: "Cualquier tela",
    tono: "mixto",
    descripcion: "Subí y bajá tus cortinas con un control, sin cadenas a la vista.",
    idealPara: "Ventanas altas o grandes",
    imagen: { id: "IMG-09", archivo: "sistema-motorizada.jpg", alt: "Cortina roller motorizada bajando sobre una ventana al atardecer" },
    video: { id: "VID-03", archivo: "sistema-motorizada.mp4" },
  },
];

/** Opciones del select "Sistema de interés" del formulario. */
export const opcionesSistema = [
  ...sistemas.map((s) => s.nombre),
  "Cortinas de tela (blackout / gasas)",
  "No sé, quiero asesoramiento",
];
