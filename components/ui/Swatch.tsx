"use client";

import Image from "next/image";
import { mediaSrc } from "@/lib/media-path";

type Props = {
  nombre: string;
  archivo: string;
  available: boolean;
  active: boolean;
  onSelect: () => void;
};

/** Muestra circular de tela: borde 2 px --card y anillo 2 px --ink si está activa. */
export function Swatch({ nombre, archivo, available, active, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`Color ${nombre}`}
      className={`group/sw relative h-10 w-10 flex-none rounded-full border-2 border-card transition-shadow duration-200 sm:h-11 sm:w-11 ${
        active ? "shadow-[0_0_0_2px_var(--ink)]" : "shadow-[0_0_0_1px_var(--line)] hover:shadow-[0_0_0_2px_var(--brand-gray)]"
      }`}
    >
      <span className="absolute inset-0 overflow-hidden rounded-full">
        {available ? (
          <Image src={mediaSrc(archivo)} alt="" fill sizes="44px" className="object-cover" />
        ) : (
          <span className="block h-full w-full border border-dashed border-line bg-surface" />
        )}
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-sm bg-ink px-2 py-1 text-[12px] font-medium text-on-dark opacity-0 transition-opacity duration-150 group-hover/sw:opacity-100 group-focus-visible/sw:opacity-100"
      >
        {nombre}
      </span>
    </button>
  );
}
