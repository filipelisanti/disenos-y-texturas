import { BadgeCheck, Receipt, Wrench } from "lucide-react";
import { contacto } from "@/data/contacto";
import { mediaManifest } from "@/lib/media";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LightRays } from "@/components/ui/LightRays";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { HeroMedia } from "./HeroMedia";

const confianza = [
  { icon: BadgeCheck, text: contacto.distribuidor },
  { icon: Receipt, text: "Presupuesto sin cargo" },
  { icon: Wrench, text: "Instalación profesional" },
];

export function Hero() {
  const avail = mediaManifest([
    "hero-cortinas.jpg",
    "hero-cortinas.mp4",
    "hero-cortinas-mobile.jpg",
    "hero-cortinas-mobile.mp4",
  ]);

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="relative isolate flex items-end overflow-hidden bg-dark text-on-dark"
      style={{ minHeight: "clamp(640px, 100svh, 920px)" }}
    >
      <HeroMedia avail={avail} />
      <div className="absolute inset-0 hidden bg-[image:var(--overlay-hero)] md:block" aria-hidden="true" />
      <div className="absolute inset-0 bg-[image:var(--overlay-hero-mobile)] md:hidden" aria-hidden="true" />
      <div className="absolute inset-0 bg-[image:var(--overlay-hero-top)]" aria-hidden="true" />
      <LightRays />

      <div className="container-site relative pb-[clamp(56px,10vh,112px)] pt-28">
        <div className="max-w-[640px] md:w-10/12 lg:w-7/12">
          <div className="hero-in" style={{ animationDelay: "0ms" }}>
            <Eyebrow tone="dark">Cortinas técnicas · Decoración de interiores</Eyebrow>
            <h1 id="inicio-title" className="t-h1 mt-5 text-on-dark">
              La <em className="italic">luz</em> justa
              <br />
              para cada ambiente.
            </h1>
          </div>
          <div className="hero-in" style={{ animationDelay: "120ms" }}>
            <p className="t-lead mt-6 max-w-[52ch] text-on-dark opacity-90">
              Asesoramos, confeccionamos a medida e instalamos cortinas técnicas y de tela en Zona Sur y CABA. Vos elegís
              cuánta luz entra; nosotros nos ocupamos del resto.
            </p>
          </div>
          <div
            className="hero-in mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "240ms" }}
          >
            <Button href={buildWhatsAppUrl()} external icon={<WhatsAppIcon size={18} />}>
              Pedí tu presupuesto sin cargo
            </Button>
            <Button href="#productos" variant="ghost-dark">
              Ver sistemas
            </Button>
          </div>
          <ul
            className="hero-in t-caption mt-8 flex flex-col gap-2.5 text-on-dark-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3"
            style={{ animationDelay: "360ms" }}
          >
            {confianza.map(({ icon: Icon, text }, i) => (
              <li key={text} className="inline-flex items-center gap-2">
                {i > 0 && (
                  <span className="mr-1 hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                )}
                <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="scroll-indicator absolute bottom-[clamp(56px,10vh,112px)] right-[clamp(20px,5vw,48px)] hidden h-12 w-px lg:block"
          aria-hidden="true"
        >
          <span className="absolute inset-0 bg-on-dark-muted opacity-60" />
          <span className="scroll-dot absolute -left-[2.5px] top-0 h-1.5 w-1.5 rounded-full bg-amber" />
        </div>
      </div>
    </section>
  );
}
