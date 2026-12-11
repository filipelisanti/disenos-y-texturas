import { pasos } from "@/data/pasos";
import { hasMedia } from "@/lib/media";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Media } from "@/components/ui/Media";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";

export function Process() {
  return (
    <Section id="como-trabajamos" labelledBy="proceso-title" tone="surface">
      <div className="container-site">
        <div className="grid grid-cols-12 gap-y-16 lg:gap-x-6">
          <div className="col-span-12 lg:col-span-5">
            <div className="max-w-[520px] lg:sticky lg:top-[112px]">
              <Parallax>
                <Media
                  id="IMG-18"
                  file="instalacion.jpg"
                  available={hasMedia("instalacion.jpg")}
                  alt="Instalador subido a una escalera fijando el soporte de una cortina roller"
                  sizes="(min-width: 1024px) 500px, 90vw"
                  className="panel-mask aspect-[4/5]"
                />
              </Parallax>
              <div className="relative z-10 -mt-10 ml-6 w-fit rounded-md bg-amber px-6 py-5 text-on-amber shadow-float">
                <p className="font-serif text-[22px] leading-tight">Presupuesto sin cargo</p>
                <p className="mt-1 text-[14px]">Escribinos y coordinamos.</p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <SectionHeading
              id="proceso-title"
              eyebrow="Cómo trabajamos"
              title="Del primer mensaje a la cortina instalada."
              lead="Un proceso simple, con una persona que te acompaña en cada paso."
              className="lg:!w-full"
            />

            <ol className="relative flex flex-col gap-10">
              <span aria-hidden="true" className="absolute bottom-3 left-[4.5px] top-3 w-px bg-line" />
              {pasos.map((p, i) => (
                <Reveal as="li" key={p.titulo} delay={i * 80} className="relative flex gap-6 pl-9">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[16px] h-2.5 w-2.5 rounded-full bg-amber ring-4 ring-surface"
                  />
                  <span aria-hidden="true" className="t-num w-[64px] flex-none !text-[44px] text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-serif text-[22px] font-medium leading-[1.2] tracking-[-0.01em] text-ink">
                      <span className="sr-only">Paso {i + 1}: </span>
                      {p.titulo}
                    </h3>
                    <p className="t-body mt-2 text-muted">{p.texto}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Button
              href={buildWhatsAppUrl("Hola, quiero agendar una visita para medir.")}
              external
              icon={<WhatsAppIcon size={18} />}
              className="mt-12"
            >
              Agendá una visita
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
