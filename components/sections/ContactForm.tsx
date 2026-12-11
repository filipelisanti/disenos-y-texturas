"use client";

import { useState } from "react";
import { opcionesSistema } from "@/data/sistemas";
import { buildPresupuestoMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";

type FieldName = "nombre" | "telefono" | "zona" | "ambiente" | "sistema" | "ventanas" | "mensaje";
type Errors = Partial<Record<FieldName, string>>;

const zonas = ["Zona Sur (GBA)", "CABA", "Otra zona"];
const ambientes = ["Living", "Dormitorio", "Cocina", "Comedor", "Oficina / comercio", "Otro"];

function mensajeDeError(el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): string | undefined {
  const v = el.validity;
  if (v.valid) return undefined;
  if (v.valueMissing) return el instanceof HTMLSelectElement ? "Elegí una opción." : "Completá este campo.";
  if (v.patternMismatch) return "Ingresá un teléfono válido, por ejemplo 11 2345-6789.";
  if (v.rangeUnderflow) return "Tiene que ser al menos 1.";
  if (v.badInput || v.stepMismatch) return "Ingresá un número entero.";
  return el.validationMessage;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});

  const validateField = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const name = el.name as FieldName;
    setErrors((e) => ({ ...e, [name]: mensajeDeError(el) }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Array.from(form.elements).filter(
      (el): el is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
        el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement,
    );
    const nuevos: Errors = {};
    fields.forEach((el) => {
      const msg = mensajeDeError(el);
      if (msg) nuevos[el.name as FieldName] = msg;
    });
    setErrors(nuevos);
    const primero = fields.find((el) => nuevos[el.name as FieldName]);
    if (primero) {
      primero.focus();
      return;
    }
    const data = new FormData(form);
    const get = (k: FieldName) => String(data.get(k) ?? "");
    const texto = buildPresupuestoMessage({
      nombre: get("nombre"),
      telefono: get("telefono"),
      zona: get("zona"),
      ambiente: get("ambiente"),
      sistema: get("sistema"),
      ventanas: get("ventanas"),
      mensaje: get("mensaje"),
    });
    window.open(buildWhatsAppUrl(texto), "_blank", "noopener,noreferrer");
  };

  const fieldProps = (name: FieldName) => ({
    id: `f-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-error` : undefined,
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      if (errors[name] !== undefined) validateField(e.currentTarget);
    },
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      if (errors[name]) validateField(e.currentTarget);
    },
    className: "field",
  });

  const label = (name: FieldName, children: string, required?: boolean) => (
    <label htmlFor={`f-${name}`} className="mb-2 block text-[13px] font-semibold text-ink">
      {children}
      {required && (
        <span aria-hidden="true" className="text-brand-gray">
          *
        </span>
      )}
    </label>
  );

  const error = (name: FieldName) =>
    errors[name] ? (
      <p id={`f-${name}-error`} className="mt-1.5 text-[13px] font-medium text-error">
        {errors[name]}
      </p>
    ) : null;

  const select = (name: FieldName, options: string[], required?: boolean) => (
    <select {...fieldProps(name)} required={required} defaultValue="">
      <option value="" disabled={required}>
        {required ? "Elegí una opción" : "Opcional"}
      </option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label="Pedido de presupuesto por WhatsApp"
      className="rounded-lg bg-card p-6 shadow-card sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("nombre", "Nombre", true)}
          <input {...fieldProps("nombre")} type="text" autoComplete="name" required />
          {error("nombre")}
        </div>
        <div>
          {label("telefono", "Teléfono", true)}
          <input
            {...fieldProps("telefono")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            pattern="[0-9+\(\)\s\-]{8,}"
            required
          />
          {error("telefono")}
        </div>
        <div className="sm:col-span-2">
          {label("zona", "Zona", true)}
          {select("zona", zonas, true)}
          {error("zona")}
        </div>
        <div>
          {label("ambiente", "Ambiente")}
          {select("ambiente", ambientes)}
        </div>
        <div>
          {label("ventanas", "Cantidad de ventanas")}
          <input {...fieldProps("ventanas")} type="number" min={1} step={1} inputMode="numeric" />
          {error("ventanas")}
        </div>
        <div className="sm:col-span-2">
          {label("sistema", "Sistema de interés")}
          {select("sistema", opcionesSistema)}
        </div>
        <div className="sm:col-span-2">
          {label("mensaje", "Mensaje")}
          <textarea {...fieldProps("mensaje")} rows={4} placeholder="Opcional" />
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn--block mt-8">
        <WhatsAppIcon size={18} />
        <span>Enviar por WhatsApp</span>
      </button>
      <p className="t-caption mt-4 text-center text-muted">Tus datos solo se usan para responder tu consulta.</p>
    </form>
  );
}
