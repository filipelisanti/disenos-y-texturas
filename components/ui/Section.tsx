import type { ReactNode } from "react";

type Props = {
  id: string;
  labelledBy: string;
  tone?: "bg" | "surface" | "dark";
  className?: string;
  children: ReactNode;
};

const TONES = {
  bg: "bg-bg",
  surface: "bg-surface",
  dark: "bg-dark-2 text-on-dark",
} as const;

/** Envoltorio común de sección: ancla, aria-labelledby, fondo y padding vertical. */
export function Section({ id, labelledBy, tone = "bg", className = "", children }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section-pad relative ${TONES[tone]} ${className}`}>
      {children}
    </section>
  );
}
