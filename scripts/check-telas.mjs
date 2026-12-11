// Verifica que existan los 77 archivos de telas declarados en data/telas.ts.
// Uso: npm run check:telas
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const { colecciones, todosLosArchivosDeTela } = await import(path.join(root, "data", "telas.ts"));

const ESPERADOS = { colecciones: 19, archivos: 77 };
let ok = true;

if (colecciones.length !== ESPERADOS.colecciones) {
  console.error(`✗ Se esperaban ${ESPERADOS.colecciones} colecciones y hay ${colecciones.length}.`);
  ok = false;
}
if (todosLosArchivosDeTela.length !== ESPERADOS.archivos) {
  console.error(`✗ Se esperaban ${ESPERADOS.archivos} archivos y hay ${todosLosArchivosDeTela.length}.`);
  ok = false;
}

const faltantes = todosLosArchivosDeTela.filter((f) => !fs.existsSync(path.join(root, "public", "media", f)));
if (faltantes.length) {
  ok = false;
  console.error(`✗ Faltan ${faltantes.length} de ${todosLosArchivosDeTela.length} archivos en public/media/:`);
  faltantes.forEach((f) => console.error(`  - ${f}`));
} else {
  console.log(`✓ Los ${todosLosArchivosDeTela.length} archivos de telas existen.`);
}

process.exit(ok ? 0 : 1);
