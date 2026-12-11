"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { mediaSrc } from "@/lib/media-path";
import { useInView, useReducedMotion } from "@/lib/hooks";

export type MediaVideo = {
  id: string;
  file: string;
  available: boolean;
  /** auto: se reproduce siempre. in-view: solo mientras está en viewport (threshold .5). */
  mode?: "auto" | "in-view";
  /** Permite al padre desactivar el video (p. ej. según breakpoint). */
  enabled?: boolean;
};

type Props = {
  id: string;
  file: string;
  available: boolean;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Clases del contenedor: debe definir el tamaño (aspect-ratio o alto). */
  className?: string;
  /** Clases de la capa interna (imagen + video), útil para hovers de escala. */
  innerClassName?: string;
  objectPosition?: string;
  fit?: "cover" | "contain";
  video?: MediaVideo;
};

/**
 * Imagen o video con placeholder. Si el archivo todavía no existe muestra
 * una caja del mismo tamaño con el ID del medio, así el layout nunca se rompe.
 */
export function Media({
  id,
  file,
  available,
  alt,
  sizes,
  priority,
  className = "",
  innerClassName = "",
  objectPosition,
  fit = "cover",
  video,
}: Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(wrapperRef, { threshold: 0.5 });

  const canPlayVideo = !!video && video.available && video.enabled !== false && !reduced;
  const mode = video?.mode ?? "auto";
  const shouldPlay = canPlayVideo && (mode === "auto" || inView);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (shouldPlay) v.play().catch(() => undefined);
    else v.pause();
  }, [shouldPlay]);

  const nothingAvailable = !available && !(video && video.available);
  const fitClass = fit === "cover" ? "object-cover" : "object-contain";

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      {nothingAvailable ? (
        <div className="media-placeholder" role="img" aria-label={alt}>
          <span>
            {id} · {file}
            {video && (
              <>
                <br />
                {video.id} · {video.file}
              </>
            )}
          </span>
        </div>
      ) : (
        <div className={`absolute inset-0 ${innerClassName}`}>
          {available && (
            <Image
              src={mediaSrc(file)}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className={fitClass}
              style={objectPosition ? { objectPosition } : undefined}
            />
          )}
          {canPlayVideo && (
            <video
              ref={videoRef}
              className={`absolute inset-0 h-full w-full ${fitClass}`}
              style={objectPosition ? { objectPosition } : undefined}
              src={mediaSrc(video.file)}
              poster={available ? mediaSrc(file) : undefined}
              autoPlay={mode === "auto"}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
            />
          )}
          {!available && <span className="sr-only">{alt}</span>}
        </div>
      )}
    </div>
  );
}
