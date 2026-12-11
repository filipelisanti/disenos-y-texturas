import { BadgeCheck, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { contacto } from "@/data/contacto";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { InstagramIcon } from "@/components/icons/Instagram";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

type Item = { icon: ReactNode; label: string; value: ReactNode; href?: string; external?: boolean };

const items: Item[] = [
  { icon: <WhatsAppIcon size={20} />, label: "WhatsApp", value: contacto.telefonoVisible, href: buildWhatsAppUrl(), external: true },
  {
    icon: <Phone size={20} strokeWidth={1.5} aria-hidden="true" />,
    label: "Teléfono",
    value: contacto.telefonoVisible,
    href: `tel:${contacto.telefonoTel}`,
  },
  { icon: <InstagramIcon size={20} />, label: "Instagram", value: contacto.instagramHandle, href: contacto.instagram, external: true },
  {
    icon: <MapPin size={20} strokeWidth={1.5} aria-hidden="true" />,
    label: "Zona",
    value: (
      <>
        Zona Sur del GBA y CABA <span className="font-medium text-muted">· {contacto.zonaDetalle}</span>
      </>
    ),
  },
];

export function Contact() {
  return (
    <Section id="contacto" labelledBy="contacto-title">
      <div className="container-site">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-6">
          <div className="col-span-12 lg:col-span-5">
            <SectionHeading
              id="contacto-title"
              eyebrow="Contacto"
              title="Pedí tu presupuesto sin cargo."
              lead="Completá estos datos y se abre WhatsApp con tu consulta lista para enviar. Te respondemos a la brevedad."
              className="!mb-10 lg:!w-full"
            />
            <ul className="flex flex-col gap-5">
              {items.map((it) => (
                <li key={it.label} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-surface text-brand-gray">
                    {it.icon}
                  </span>
                  <div>
                    <p className="t-caption text-muted">{it.label}</p>
                    {it.href ? (
                      <a
                        href={it.href}
                        {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="link-ink text-[16px] font-semibold"
                      >
                        {it.value}
                      </a>
                    ) : (
                      <p className="text-[16px] font-semibold text-ink">{it.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <p className="t-caption mt-8 inline-flex items-center gap-2 text-brand-gray">
              <BadgeCheck size={16} strokeWidth={1.5} aria-hidden="true" />
              {contacto.distribuidor}
            </p>
          </div>

          <Reveal className="col-span-12 lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
