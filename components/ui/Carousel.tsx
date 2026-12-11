"use client";

import { Children, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  label: string;
  /** Clases de grid a partir de sm (640 px), donde deja de ser carrusel. */
  gridClassName: string;
  /** Ancho de cada ítem en mobile, p. ej. "w-[82%]". */
  itemWidth: string;
  /** Clases extra por ítem (por índice), p. ej. para spans en tablet. */
  itemClassNames?: string[];
  tone?: "light" | "dark";
};

/** Grid en tablet/desktop, carrusel con scroll-snap y dots en mobile (<640 px). */
export function Carousel({ children, label, gridClassName, itemWidth, itemClassNames = [], tone = "light" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const items = Children.toArray(children);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    if (!first) return;
    const step = first.offsetWidth + 16;
    setActive(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
  };

  return (
    <div>
      <div
        ref={ref}
        onScroll={onScroll}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={`snap-row -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 ${gridClassName}`}
      >
        {items.map((child, i) => (
          <div key={i} className={`flex shrink-0 snap-start sm:w-auto ${itemWidth} ${itemClassNames[i] ?? ""}`}>
            {child}
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-center gap-2 sm:hidden" aria-hidden="true">
        {items.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded-pill transition-all duration-300 ${
              i === active ? "w-[18px] bg-amber" : `w-1.5 ${tone === "dark" ? "bg-[var(--dot-on-dark)]" : "bg-line"}`
            }`}
          />
        ))}
      </div>
    </div>
  );
}
