import { sistemas } from "@/data/sistemas";
import { todosLosArchivosDeTela } from "@/data/telas";
import { hasMedia, mediaManifest } from "@/lib/media";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { LightBar } from "@/components/ui/LightBar";
import { Isotipo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SystemCard } from "@/components/ui/SystemCard";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { FabricExplorer } from "./FabricExplorer";

export function Products() {
  const logoAvailable = hasMedia("logo-isotipo.png");
  const telasDisponibles = mediaManifest(todosLosArchivosDeTela);

  const cards = [
    ...sistemas.map((s) => (
      <SystemCard
        key={s.id}
        sistema={s}
        imageAvailable={hasMedia(s.imagen.archivo)}
        videoAvailable={s.video ? hasMedia(s.video.archivo) : false}
      />
    )),
    <div
      key="cta"
      className="flex w-full flex-col justify-center rounded-lg border border-line bg-surface p-7"
    >
      <Isotipo size={40} available={logoAvailable} surface="light" />
      <h3 className="t-h3 mt-6 text-ink">¿No sabés cuál elegir?</h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-muted">
        Contanos el ambiente y la orientación de la ventana. Te recomendamos sistema y tela sin cargo.
      </p>
      <Button
        href={buildWhatsAppUrl("Hola, no sé qué cortina elegir. ¿Me asesoran?")}
        external
        variant="secondary"
        icon={<WhatsAppIcon size={18} />}
        compact
        className="mt-6 !h-auto min-h-[44px] self-start !whitespace-normal !px-5 py-3 text-left"
      >
        Escribinos por WhatsApp
      </Button>
    </div>,
  ];

  return (
    <Section id="productos" labelledBy="productos-title">
      <div className="container-site">
        <SectionHeading
          id="productos-title"
          eyebrow="Productos"
          title="Siete sistemas para decidir cuánta luz entra."
          lead="Cada ambiente pide algo distinto: tamizar el sol de la tarde, ver hacia afuera sin encandilarte o dormir a oscuras. Te ayudamos a elegir el sistema y la tela."
        >
          <LightBar className="mt-8 w-full sm:w-[calc(5/7*100%)]" />
        </SectionHeading>

        <Carousel
          label="Sistemas de cortinas"
          gridClassName="sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          itemWidth="w-[82%]"
        >
          {cards.map((card, i) => (
            <Reveal key={i} delay={(i % 4) * 80} className="flex w-full">
              {card}
            </Reveal>
          ))}
        </Carousel>

        <div className="mt-14 border-t border-line pt-14">
          <FabricExplorer disponibles={telasDisponibles} />
        </div>
      </div>
    </Section>
  );
}
