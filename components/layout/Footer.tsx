import { BadgeCheck, Phone } from "lucide-react";
import { contacto, navLinks } from "@/data/contacto";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { InstagramIcon } from "@/components/icons/Instagram";
import { Isotipo } from "@/components/ui/Logo";

const footerLinks = [{ href: "#inicio", label: "Inicio" }, ...navLinks];

export function Footer({ logoAvailable }: { logoAvailable: boolean }) {
  const year = new Date().getFullYear();
  const linkCls = "rounded-sm transition-colors duration-200 hover:text-on-dark";
  return (
    <footer className="bg-dark pb-8 pt-[72px] text-[15px] text-on-dark-muted">
      <div className="container-site">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div>
            <div className="flex items-center gap-3">
              <Isotipo size={44} available={logoAvailable} surface="dark" />
              <p className="font-serif text-[20px] font-medium leading-tight text-on-dark">{contacto.marca}</p>
            </div>
            <p className="mt-4">{contacto.bajada}</p>
            <p className="t-caption mt-3 inline-flex items-center gap-2">
              <BadgeCheck size={16} strokeWidth={1.5} aria-hidden="true" />
              {contacto.distribuidor}
            </p>
          </div>

          <nav aria-label="Secciones">
            <h2 className="t-col-title">Secciones</h2>
            <ul className="mt-5 space-y-2.5">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="t-col-title">Contacto</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                  <WhatsAppIcon size={18} /> WhatsApp {contacto.telefonoVisible}
                </a>
              </li>
              <li>
                <a href={`tel:${contacto.telefonoTel}`} className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                  <Phone size={18} strokeWidth={1.5} aria-hidden="true" /> {contacto.telefonoVisible}
                </a>
              </li>
              <li>
                <a href={contacto.instagram} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2.5 ${linkCls}`}>
                  <InstagramIcon size={18} /> {contacto.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="t-col-title">Zona de trabajo</h2>
            <p className="mt-5">{contacto.zona}</p>
            <p className="mt-1">{contacto.zonaDetalle}</p>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn--compact mt-6">
              <WhatsAppIcon size={18} />
              <span>Pedí presupuesto</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex items-center justify-between gap-6 border-t border-glass-line pt-6">
          <p className="t-caption">© {year} {contacto.marca}</p>
          <div className="flex items-center gap-1">
            <a href={contacto.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Diseños y Texturas" className={`flex h-11 w-11 items-center justify-center rounded-full ${linkCls}`}>
              <InstagramIcon size={20} />
            </a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp de Diseños y Texturas" className={`flex h-11 w-11 items-center justify-center rounded-full ${linkCls}`}>
              <WhatsAppIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
