import fs from "node:fs";
import path from "node:path";

const MEDIA_DIR = path.join(process.cwd(), "public", "media");

/**
 * Server-side: indica si un archivo de public/media existe.
 * Se evalúa en build (la página es estática), así que al agregar medios
 * hay que volver a correr `npm run build`.
 */
export function hasMedia(file: string): boolean {
  return fs.existsSync(path.join(MEDIA_DIR, file));
}

/** Devuelve un mapa archivo → existe, para pasar a componentes cliente. */
export function mediaManifest(files: readonly string[]): Record<string, boolean> {
  return Object.fromEntries(files.map((f) => [f, hasMedia(f)]));
}
