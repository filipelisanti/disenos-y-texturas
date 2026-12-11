"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { Media } from "./Media";

export type LightboxItem = {
  id: string;
  file: string;
  available: boolean;
  alt: string;
  title: string;
  detail: string;
};

type Props = {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
};

/** Lightbox con <dialog> modal: Esc cierra, flechas navegan, el foco queda dentro. */
export function Lightbox({ items, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  const item = index !== null ? items[index] : null;

  return (
    <dialog
      ref={ref}
      aria-label={item ? `${item.title} — ${item.detail}` : "Galería"}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onChange(null);
      }}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 text-on-dark"
    >
      {item && (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-4 py-16 sm:px-20">
          <figure className="flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center gap-4 min-h-0">
            <Media
              key={item.id}
              id={item.id}
              file={item.file}
              available={item.available}
              alt={item.alt}
              fit="contain"
              sizes="100vw"
              className="fade-in h-full min-h-[240px] w-full rounded-md"
            />
            <figcaption className="text-center text-[15px]">
              <span className="font-semibold">{item.title}</span>
              <span className="text-on-dark-muted"> · {item.detail}</span>
              <span className="t-caption mt-1 block text-on-dark-muted">
                {index! + 1} / {items.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Cerrar galería"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ghost-fill)] text-on-dark hover:bg-[var(--ghost-fill-hover)]"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Imagen anterior"
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--ghost-fill)] text-on-dark hover:bg-[var(--ghost-fill-hover)] sm:left-5"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Imagen siguiente"
            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--ghost-fill)] text-on-dark hover:bg-[var(--ghost-fill-hover)] sm:right-5"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </dialog>
  );
}
