import { contacto } from "@/data/contacto";
import { trabajos } from "@/data/trabajos";
import { hasMedia } from "@/lib/media";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { WorkGallery } from "./WorkGallery";

export function Work() {
  const items = trabajos.map((t) => ({
    id: t.id,
    file: t.archivo,
    available: hasMedia(t.archivo),
    alt: t.alt,
    title: t.ambiente,
    detail: t.detalle,
  }));

  return (
    <Section id="trabajos" labelledBy="trabajos-title">
      <div className="container-site">
        <Reveal className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="lg:w-7/12">
            <Eyebrow>Nuestros trabajos</Eyebrow>
            <h2 id="trabajos-title" className="t-h2 mt-4 text-ink">
              Ambientes que ya cambiaron de luz.
            </h2>
          </div>
          <Button href={contacto.instagram} external variant="link" className="self-start lg:self-end">
            Ver más en Instagram {contacto.instagramHandle}
          </Button>
        </Reveal>

        <WorkGallery items={items} />

        {/* TODO: imágenes ilustrativas generadas. Reemplazar por fotos reales de instalaciones. */}
        <p className="t-caption mt-5 text-muted">
          Imágenes ilustrativas. [Reemplazar por fotos reales de instalaciones]
        </p>
      </div>
    </Section>
  );
}
