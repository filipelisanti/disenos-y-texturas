import { BadgeCheck, MessagesSquare, Scissors, Wrench } from "lucide-react";
import { hasMedia } from "@/lib/media";
import { Counter } from "@/components/ui/Counter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Media } from "@/components/ui/Media";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const pilares = [
  { icon: MessagesSquare, titulo: "Asesoramiento", texto: "Te ayudamos a elegir sistema, tela y color." },
  { icon: Scissors, titulo: "Confección a medida", texto: "Cada cortina se hace para tu ventana." },
  { icon: Wrench, titulo: "Instalación profesional", texto: "Colocamos rieles y soportes sin que te ocupes de nada." },
  { icon: BadgeCheck, titulo: "Distribuidor Oficial Privasol", texto: "Sistemas técnicos con respaldo de fábrica." },
];

const stats: { valor: React.ReactNode; label: string }[] = [
  { valor: <Counter value={7} />, label: "sistemas de cortinas" },
  { valor: <Counter value={19} />, label: "colecciones de tela propias" },
  {
    // Placeholder: reemplazar por la cifra real
    valor: (
      <>
        [<span className="text-amber">+</span>500]
      </>
    ),
    label: "ambientes vestidos",
  },
  { valor: "Sin cargo", label: "presupuesto" },
];

export function About() {
  return (
    <Section id="nosotros" labelledBy="nosotros-title" tone="surface">
      <div className="container-site">
        <div className="grid grid-cols-12 items-center gap-y-20 lg:gap-x-6">
          {/* Composición de imágenes con profundidad */}
          <div className="col-span-12 lg:col-span-6">
            <div className="relative mb-[12%] w-[85%] sm:w-[70%] lg:mb-[10%] lg:w-[calc(5/6*100%)]">
              <div
                aria-hidden="true"
                className="panel-mask absolute -left-6 -top-6 hidden h-full w-full bg-[var(--echo-panel)] md:block"
              />
              <Parallax>
                <Media
                  id="IMG-10"
                  file="asesoramiento.jpg"
                  available={hasMedia("asesoramiento.jpg")}
                  alt="Asesora mostrando muestras de tela junto a una ventana con luz natural"
                  sizes="(min-width: 1024px) 500px, 85vw"
                  className="panel-mask aspect-[4/5]"
                />
              </Parallax>
              <Media
                id="IMG-11"
                file="detalle-confeccion.jpg"
                available={hasMedia("detalle-confeccion.jpg")}
                alt="Detalle de la costura y terminación de una cortina de tela"
                sizes="(min-width: 1024px) 230px, 40vw"
                className="!absolute -bottom-[10%] -right-[15%] aspect-square w-[47%] rounded-md border-[6px] border-surface shadow-float lg:w-[46%]"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Eyebrow>Nosotros</Eyebrow>
              <h2 id="nosotros-title" className="t-h2 mt-4 text-ink">
                Miramos la luz antes que la ventana.
              </h2>
              <p className="t-body mt-5 text-muted">
                En Diseños y Texturas asesoramos, confeccionamos e instalamos cortinas técnicas y de tela a medida. Antes
                de hablar de modelos, vemos cómo entra el sol, qué privacidad necesitás y cómo está decorado el
                ambiente. Después, cortamos, cosemos e instalamos con terminaciones prolijas.
              </p>
              <p className="t-body mt-3 text-muted">[Opcional: años de trayectoria]</p>
            </Reveal>

            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {pilares.map(({ icon: Icon, titulo, texto }, i) => (
                <Reveal as="li" key={titulo} delay={i * 80} className="flex gap-4">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-card text-brand-gray">
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold leading-snug text-ink">{titulo}</h3>
                    <p className="mt-1 text-[14px] leading-[1.55] text-muted">{texto}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-[72px] grid grid-cols-2 gap-y-10 border-t border-line pt-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse gap-3 border-line odd:pl-0 even:border-l even:pl-6 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="t-caption text-muted">{s.label}</dt>
              <dd className="t-num text-ink">{s.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
