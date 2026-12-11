"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { categorias, colecciones, type CategoriaTela } from "@/data/telas";
import { mediaSrc } from "@/lib/media-path";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Swatch } from "@/components/ui/Swatch";

type Props = { disponibles: Record<string, boolean> };

const porCategoria = (cat: CategoriaTela) => colecciones.filter((c) => c.categoria === cat);

export function FabricExplorer({ disponibles }: Props) {
  const uid = useId();
  const [catIndex, setCatIndex] = useState(0);
  const categoria = categorias[catIndex];
  const lista = porCategoria(categoria.id);
  const [colId, setColId] = useState(lista[0].id);
  const [colorIndex, setColorIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const coleccion = lista.find((c) => c.id === colId) ?? lista[0];
  const color = coleccion.colores[colorIndex] ?? coleccion.colores[0];

  // Crossfade de 250 ms: la capa anterior queda debajo mientras entra la nueva
  const [capas, setCapas] = useState<{ actual: string; anterior: string | null }>({
    actual: color.archivo,
    anterior: null,
  });
  useEffect(() => {
    setCapas((c) => (c.actual === color.archivo ? c : { actual: color.archivo, anterior: c.actual }));
  }, [color.archivo]);

  const selectCategoria = (i: number) => {
    setCatIndex(i);
    setColId(porCategoria(categorias[i].id)[0].id);
    setColorIndex(0);
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % categorias.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + categorias.length) % categorias.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = categorias.length - 1;
    else return;
    e.preventDefault();
    selectCategoria(next);
    tabRefs.current[next]?.focus();
  };

  const tabId = (i: number) => `${uid}-tab-${i}`;
  const panelId = `${uid}-panel`;
  const alt = `${coleccion.descripcion} ${coleccion.nombre}, color ${color.nombre}`;

  return (
    <section id="telas" aria-labelledby="telas-title">
      <Reveal className="grid grid-cols-12 gap-x-6 gap-y-6">
        <div className="col-span-12 lg:col-span-6">
          <Eyebrow>Telas a medida</Eyebrow>
          <h3
            id="telas-title"
            className="mt-4 font-serif text-[clamp(1.75rem,1.4rem+1.2vw,2.25rem)] font-normal leading-[1.12] tracking-[-0.015em] text-ink"
          >
            Telas propias para cortinas de tela
          </h3>
        </div>
        <div className="col-span-12 self-end lg:col-span-5 lg:col-start-8">
          <p className="t-body text-muted">
            19 colecciones de blackout y gasas en tonos naturales. Elegí una, mirá sus colores y consultanos por esa
            tela.
          </p>
          <Button
            href={buildWhatsAppUrl("Hola, quiero ver las telas en persona. ¿Me acercan el muestrario?")}
            external
            variant="link"
            className="mt-4"
          >
            Ver telas en persona: pedí el muestrario
          </Button>
        </div>
      </Reveal>

      <div role="tablist" aria-label="Categorías de telas" className="mt-12 flex flex-wrap gap-2">
        {categorias.map((cat, i) => {
          const selected = i === catIndex;
          return (
            <button
              key={cat.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={tabId(i)}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={panelId}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectCategoria(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`h-11 rounded-pill border px-5 text-[15px] font-semibold transition-colors duration-200 ${
                selected ? "border-ink bg-ink text-on-dark" : "border-line text-ink hover:border-ink"
              }`}
            >
              {cat.nombre} · {porCategoria(cat.id).length}
            </button>
          );
        })}
      </div>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Características de ${categoria.nombre}`}>
        {categoria.caracteristicas.map((c) => (
          <li key={c} className="rounded-pill bg-amber-soft px-3 py-1.5 text-[13px] font-medium text-ink">
            {c}
          </li>
        ))}
      </ul>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(catIndex)}
        className="mt-6 grid grid-cols-12 gap-6 rounded-lg border border-line bg-card p-5 sm:p-8"
      >
        {/* Colecciones: pills con scroll en mobile, lista vertical desde md */}
        <div className="col-span-12 md:col-span-4">
          <div
            role="group"
            aria-label="Colecciones"
            className="snap-row -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0"
          >
            {lista.map((c) => {
              const selected = c.id === coleccion.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setColId(c.id);
                    setColorIndex(0);
                  }}
                  className={`relative flex h-11 flex-none items-center justify-between gap-3 whitespace-nowrap rounded-pill border px-4 text-left text-[16px] font-semibold text-ink transition-colors duration-200 md:h-[52px] md:rounded-sm md:border-0 ${
                    selected
                      ? "border-ink bg-surface md:before:absolute md:before:inset-y-2 md:before:left-0 md:before:w-[3px] md:before:rounded-pill md:before:bg-amber"
                      : "border-line hover:border-ink md:hover:bg-bg"
                  }`}
                >
                  <span>{c.nombre}</span>
                  <span className="t-caption text-muted">
                    {c.colores.length}
                    <span className="sr-only"> colores</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="col-span-12 md:col-span-8">
          <div className="relative aspect-[3/1] overflow-hidden rounded-md bg-surface">
            {[capas.anterior, capas.actual].map((archivo, i) =>
              archivo ? (
                <div key={`${archivo}-${i}`} className={`absolute inset-0 ${i === 1 ? "fade-in" : ""}`}>
                  {disponibles[archivo] ? (
                    <Image
                      src={mediaSrc(archivo)}
                      alt={i === 1 ? alt : ""}
                      fill
                      sizes="(min-width: 1024px) 760px, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      className="media-placeholder rounded-md"
                      role={i === 1 ? "img" : undefined}
                      aria-label={i === 1 ? alt : undefined}
                    >
                      TEL · {archivo}
                    </div>
                  )}
                </div>
              ) : null,
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h4 className="t-h3 text-ink">{coleccion.nombre}</h4>
            <p className="t-caption text-brand-gray" aria-live="polite">
              Color: {color.nombre}
            </p>
          </div>

          {coleccion.caracteristicas.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={`Características de ${coleccion.nombre}`}>
              {coleccion.caracteristicas.map((c) => (
                <li
                  key={c}
                  className="rounded-pill border border-line px-3 py-1.5 text-[13px] font-medium text-brand-gray"
                >
                  {c}
                </li>
              ))}
            </ul>
          )}

          <div role="group" aria-label={`Colores de ${coleccion.nombre}`} className="mt-6 flex flex-wrap gap-3">
            {coleccion.colores.map((col, i) => (
              <Swatch
                key={col.archivo}
                nombre={col.nombre}
                archivo={col.archivo}
                available={!!disponibles[col.archivo]}
                active={i === colorIndex}
                onSelect={() => setColorIndex(i)}
              />
            ))}
          </div>

          <Button
            href={buildWhatsAppUrl(
              `Hola, me interesa la tela ${coleccion.nombre} color ${color.nombre}. ¿Me pasan presupuesto?`,
            )}
            external
            variant="secondary"
            className="mt-8"
          >
            Consultar por esta tela
          </Button>
        </div>
      </div>
    </section>
  );
}
