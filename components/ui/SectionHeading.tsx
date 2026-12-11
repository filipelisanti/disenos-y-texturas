import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** Contenido extra debajo del lead (p. ej. la barra de luz). */
  children?: ReactNode;
  className?: string;
};

/** eyebrow → 16 px → H2 → 20 px → lead → 56 px → contenido */
export function SectionHeading({ id, eyebrow, title, lead, align = "left", tone = "light", children, className = "" }: Props) {
  const centered = align === "center";
  return (
    <Reveal
      className={`mb-14 ${centered ? "mx-auto max-w-[760px] text-center" : "lg:w-7/12"} ${className}`}
    >
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 id={id} className={`t-h2 mt-4 ${tone === "dark" ? "text-on-dark" : "text-ink"}`}>
        {title}
      </h2>
      {lead && (
        <p className={`t-lead mt-5 ${centered ? "mx-auto" : ""} ${tone === "dark" ? "text-on-dark-muted" : "text-muted"}`}>
          {lead}
        </p>
      )}
      {children}
    </Reveal>
  );
}
