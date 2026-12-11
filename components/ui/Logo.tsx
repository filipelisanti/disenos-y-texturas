import Image from "next/image";
import { mediaSrc } from "@/lib/media-path";

type Props = {
  size: number;
  available: boolean;
  /** onDark: isotipo dentro de un cuadrado blanco. light: multiply sobre fondo claro. */
  surface: "light" | "dark";
  className?: string;
};

/** Isotipo real (PNG con fondo blanco). No se redibuja: si falta, placeholder. */
export function Isotipo({ size, available, surface, className = "" }: Props) {
  const onDark = surface === "dark";
  const inner = onDark ? size - 8 : size;
  return (
    <span
      className={`inline-flex flex-none items-center justify-center transition-colors duration-[250ms] ${
        onDark ? "rounded-sm bg-[var(--white)] p-1" : ""
      } ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {available ? (
        <Image
          src={mediaSrc("logo-isotipo.png")}
          alt=""
          width={inner}
          height={inner}
          className={onDark ? "" : "mix-blend-multiply"}
          priority
        />
      ) : (
        <span
          className="flex h-full w-full items-center justify-center rounded-sm border border-dashed border-line bg-surface text-[8px] font-semibold text-muted"
          title="LOGO · logo-isotipo.png"
        >
          LOGO
        </span>
      )}
    </span>
  );
}
