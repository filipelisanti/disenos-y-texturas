// Archivo sin imports a propósito: lo lee también scripts/check-telas.mjs.

export type CategoriaTela = "blackout" | "gasas";

export type ColorTela = { nombre: string; archivo: string };

export type Coleccion = {
  id: string;
  nombre: string;
  categoria: CategoriaTela;
  descripcion: string;
  caracteristicas: string[];
  colores: ColorTela[];
};

export type Categoria = {
  id: CategoriaTela;
  nombre: string;
  descripcion: string;
  caracteristicas: string[];
};

export const categorias: Categoria[] = [
  {
    id: "blackout",
    nombre: "Blackout",
    descripcion: "Tela blackout",
    caracteristicas: [
      "Oscurecimiento 100% en la mayoría de las colecciones",
      "100% poliéster",
      "Anchos de 1,40 y 2,80 m",
      "Lavables, aptas lavarropas",
    ],
  },
  {
    id: "gasas",
    nombre: "Gasas y voiles",
    descripcion: "Gasa",
    caracteristicas: ["Anchos de 2,80 a 3 m", "Caída liviana para cortinas de tela a medida"],
  },
];

const PREFIJO: Record<CategoriaTela, string> = {
  blackout: "telas/blackout-",
  gasas: "telas/gasas-voiles-",
};

/** "gris-claro" → "Gris claro" */
export function nombreDeColor(slug: string): string {
  const texto = slug.replace(/-/g, " ");
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function coleccion(
  categoria: CategoriaTela,
  id: string,
  nombre: string,
  prefijoArchivo: string,
  slugs: string[],
  caracteristicas: string[] = [],
): Coleccion {
  const cat = categorias.find((c) => c.id === categoria)!;
  return {
    id: `${categoria}-${id}`,
    nombre,
    categoria,
    descripcion: cat.descripcion,
    caracteristicas,
    colores: slugs.map((slug) => ({
      nombre: nombreDeColor(slug),
      archivo: `${PREFIJO[categoria]}${prefijoArchivo}${slug}.jpg`,
    })),
  };
}

export const colecciones: Coleccion[] = [
  // ---- Blackout (7) ----
  coleccion("blackout", "triada", "Triada", "triada-blackout-", ["ivory", "antique", "stone", "latte", "jasper"]),
  coleccion("blackout", "viva", "Viva", "viva-", ["white", "ivory", "sand", "antique", "plata", "jasper", "habano"], [
    "Blackout de lino bicapa",
    "Mejor caída",
  ]),
  coleccion("blackout", "amelie", "Amelie", "amelie-", ["ivory", "antique", "stone", "jasper", "pink", "blue"], ["Sin goma"]),
  coleccion("blackout", "charo", "Charo", "charo-", ["ivory", "latte", "mastic", "jasper"], ["Sin goma"]),
  coleccion(
    "blackout",
    "melody",
    "Melody",
    "melody-",
    ["white", "blanco", "natural", "arena", "plata", "gris-claro", "oscuro", "black"],
    ["Sin goma"],
  ),
  coleccion("blackout", "melanie", "Melanie", "melanie-", ["plata", "piedra", "sepia"], ["Sin goma"]),
  coleccion("blackout", "juliette", "Juliette", "juliette-", ["chalk", "ivory", "sand", "yute", "antique", "jasper"], [
    "Sin goma",
    "Misma tela de ambos lados",
  ]),
  // ---- Gasas y voiles (12) ----
  coleccion("gasas", "crochet", "Crochet", "crochet-", ["blanco", "ivory", "beige"], ["Red abierta liviana"]),
  coleccion("gasas", "loop", "Loop", "loop-", ["blanco", "ivory", "gris"], ["Efecto bouclé semitraslúcido"]),
  coleccion("gasas", "luka", "Luka", "luka-", ["blanco", "ivory", "linen", "antique", "jasper"], ["Gasa de lino"]),
  coleccion("gasas", "laica", "Laica", "laica-", ["blanco", "ivory"], ["Gasa de lino"]),
  coleccion("gasas", "laica-crush", "Laica Crush", "laica-crush-", ["blanco", "ivory"], ["Gasa de lino"]),
  coleccion("gasas", "lola", "Lola", "lola-", ["blanco", "natural", "arena", "plata", "humo"], ["Gasa de lino"]),
  coleccion("gasas", "lola-crush", "Lola Crush", "lola-crush-", ["blanco", "natural"], ["Gasa de lino"]),
  coleccion("gasas", "laura", "Laura", "laura-", ["blanco", "natural"], ["Gasa de lino"]),
  coleccion("gasas", "leonor", "Leonor", "leonor-", ["tiza", "natural", "arena", "plata"], [
    "Gasa de lino",
    "80% algodón, 10% lino, 10% poliéster",
  ]),
  coleccion("gasas", "larisa", "Larisa", "larisa-", ["blanco", "natural"], ["Flamé"]),
  coleccion("gasas", "licia", "Licia", "licia-", ["blanco", "natural", "lino", "arena", "gris", "humo"], ["Rústica"]),
  coleccion("gasas", "lourdes", "Lourdes", "lourdes-", ["blanco", "natural"], ["Voile de hilo"]),
];

export const todosLosArchivosDeTela = colecciones.flatMap((c) => c.colores.map((col) => col.archivo));
