import { opiniones } from "@/data/opiniones";
import { Carousel } from "@/components/ui/Carousel";
import { LightRays } from "@/components/ui/LightRays";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <Section id="opiniones" labelledBy="opiniones-title" tone="dark" className="overflow-hidden">
      <LightRays />
      <div className="container-site relative">
        <SectionHeading
          id="opiniones-title"
          eyebrow="Opiniones"
          title="Lo que cambia cuando la luz está bien resuelta."
          align="center"
          tone="dark"
        />

        <Carousel
          label="Opiniones de clientes"
          gridClassName="sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          itemWidth="w-[86%]"
          itemClassNames={["", "", "sm:col-span-2 lg:col-span-1"]}
          tone="dark"
        >
          {opiniones.map((o, i) => (
            <Reveal key={i} delay={i * 80} className="flex w-full">
              <figure className="flex w-full flex-col rounded-lg border border-glass-line bg-[var(--glass-fill)] p-8">
                <span aria-hidden="true" className="h-10 font-serif text-[72px] leading-none text-amber">
                  “
                </span>
                <blockquote className="t-quote mt-4 flex-1 text-on-dark">
                  <p>{o.cita}</p>
                </blockquote>
                <figcaption className="mt-6 border-t border-glass-line pt-5">
                  <p className="text-[14px] font-semibold text-on-dark">
                    {o.autor}, {o.lugar}
                  </p>
                  <p className="mt-0.5 text-[13px] text-on-dark-muted">{o.producto}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </Carousel>

        <p className="t-caption mt-10 text-center text-on-dark-muted">
          Testimonios de ejemplo — reemplazar por reseñas reales de clientes.
        </p>
      </div>
    </Section>
  );
}
