import type { Sistema } from "@/data/sistemas";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Media } from "./Media";

type Props = {
  sistema: Sistema;
  imageAvailable: boolean;
  videoAvailable?: boolean;
};

export function SystemCard({ sistema, imageAvailable, videoAvailable = false }: Props) {
  const { nombre, luz, tono, descripcion, idealPara, imagen, video } = sistema;
  return (
    <a
      href={buildWhatsAppUrl(`Hola, quiero asesoramiento sobre cortinas ${nombre}.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${nombre}: ${descripcion} Consultar por WhatsApp.`}
      className="group flex w-full flex-col overflow-hidden rounded-lg bg-card shadow-card transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-1 hover:shadow-float"
    >
      <div className="relative">
        <Media
          id={imagen.id}
          file={imagen.archivo}
          available={imageAvailable}
          alt={imagen.alt}
          sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 82vw"
          className="aspect-[4/5] rounded-t-lg"
          innerClassName="transition-transform duration-[600ms] ease-soft group-hover:scale-[1.04]"
          video={video ? { id: video.id, file: video.archivo, available: videoAvailable, mode: "in-view" } : undefined}
        />
        <span className="t-caption absolute left-3 top-3 inline-flex items-center gap-2 rounded-pill bg-[var(--chip-glass)] px-3 py-1.5 text-ink">
          <span className={`tone tone--${tono}`} aria-hidden="true" />
          {luz}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-[22px] pb-6 pt-5">
        <h3 className="t-h3 text-ink">{nombre}</h3>
        <p className="mt-2 text-[15px] leading-[1.6] text-muted">{descripcion}</p>
        <p className="t-caption mt-auto pt-4 text-brand-gray">Ideal para: {idealPara}</p>
      </div>
    </a>
  );
}
