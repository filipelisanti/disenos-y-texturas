"use client";

import { useState } from "react";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { Media } from "@/components/ui/Media";

/** Ubicación de cada tile en la grilla de 12 (filas A, B y C). */
const LAYOUT = [
  { cls: "sm:col-span-7 aspect-[4/5] sm:aspect-auto sm:h-[clamp(360px,42vw,525px)]", sizes: "(min-width: 640px) 58vw, 100vw" },
  { cls: "sm:col-span-5 aspect-[4/5] sm:aspect-auto sm:h-[clamp(360px,42vw,525px)]", sizes: "(min-width: 640px) 42vw, 100vw" },
  { cls: "sm:col-span-6 lg:col-span-4 aspect-[4/5] sm:aspect-auto sm:h-[clamp(340px,40vw,490px)]", sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },
  { cls: "sm:col-span-6 lg:col-span-4 aspect-[4/5] sm:aspect-auto sm:h-[clamp(340px,40vw,490px)]", sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" },
  { cls: "sm:col-span-12 lg:col-span-4 aspect-[4/5] sm:aspect-auto sm:h-[clamp(340px,40vw,490px)]", sizes: "(min-width: 1024px) 33vw, 100vw" },
  { cls: "sm:col-span-12 aspect-[4/3] sm:aspect-auto sm:h-[clamp(300px,42vw,530px)]", sizes: "(min-width: 1240px) 1240px, 100vw" },
];

export function WorkGallery({ items }: { items: LightboxItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4">
        {items.map((item, i) => (
          <figure key={item.id} className={`group relative overflow-hidden rounded-md ${LAYOUT[i].cls}`}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="absolute inset-0 rounded-md focus-visible:outline-offset-[-3px]"
            >
              <span className="sr-only">Ampliar imagen: </span>
              <Media
                id={item.id}
                file={item.file}
                available={item.available}
                alt={item.alt}
                sizes={LAYOUT[i].sizes}
                className="h-full w-full"
                innerClassName="transition-transform duration-[600ms] ease-soft group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="pointer-events-none absolute bottom-4 left-4 right-4 flex">
              <span className="max-w-full rounded-pill bg-glass-dark px-3.5 py-2 text-[13px] leading-[1.35] text-on-dark backdrop-blur-[6px] transition-[opacity,transform] duration-300 ease-soft lg:translate-y-1.5 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                <span className="font-semibold">{item.title}</span>
                <span> · {item.detail}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <Lightbox items={items} index={open} onChange={setOpen} />
    </>
  );
}
