import { contacto } from "@/data/contacto";

/** Arma el link de WhatsApp con el texto codificado (tildes incluidas). */
export function buildWhatsAppUrl(texto: string = contacto.mensajeBase): string {
  return `${contacto.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export type DatosPresupuesto = {
  nombre: string;
  telefono: string;
  zona: string;
  ambiente?: string;
  sistema?: string;
  ventanas?: string;
  mensaje?: string;
};

/** Texto del formulario de contacto. Omite las líneas vacías. */
export function buildPresupuestoMessage(d: DatosPresupuesto): string {
  const lineas: [string, string | undefined][] = [
    ["Nombre", d.nombre],
    ["Teléfono", d.telefono],
    ["Zona", d.zona],
    ["Ambiente", d.ambiente],
    ["Sistema", d.sistema],
    ["Ventanas", d.ventanas],
    ["Mensaje", d.mensaje],
  ];
  return [
    contacto.mensajeBase,
    ...lineas.filter(([, v]) => v && v.trim() !== "").map(([k, v]) => `${k}: ${v!.trim()}`),
  ].join("\n");
}
