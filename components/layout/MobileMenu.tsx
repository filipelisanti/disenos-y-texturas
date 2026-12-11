"use client";

import { Phone, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { contacto, navLinks } from "@/data/contacto";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { InstagramIcon } from "@/components/icons/Instagram";
import { Isotipo } from "@/components/ui/Logo";

type Props = { open: boolean; onClose: () => void; logoAvailable: boolean };

export function MobileMenu({ open, onClose, logoAvailable }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = ref.current;
    document.documentElement.style.overflow = "hidden";
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onClose();
    // Se desbloquea el scroll antes de navegar al ancla
    requestAnimationFrame(() => {
      document.documentElement.style.overflow = "";
      document.querySelector(hash)?.scrollIntoView();
      history.pushState(null, "", hash);
    });
  };

  return (
    <div
      ref={ref}
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menú"
      className="fixed inset-0 z-[60] flex flex-col bg-bg text-ink lg:hidden"
    >
      <div className="container-site flex h-16 flex-none items-center justify-between border-b border-line">
        <a href="#inicio" onClick={(e) => goTo(e, "#inicio")} className="flex items-center gap-2.5 rounded-sm">
          <Isotipo size={36} available={logoAvailable} surface="light" />
          <span className="font-serif text-[18px] font-medium leading-none">{contacto.marca}</span>
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar menú"
          className="flex h-11 w-11 items-center justify-center rounded-full"
        >
          <X size={24} strokeWidth={1.5} />
        </button>
      </div>

      <nav aria-label="Menú mobile" className="container-site flex-1 overflow-y-auto py-10">
        <ul className="flex flex-col gap-5">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => goTo(e, l.href)} className="font-serif text-[32px] leading-[1.15]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-site flex-none border-t border-line pb-8 pt-6">
        <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn--block">
          <WhatsAppIcon size={18} />
          <span>Pedí tu presupuesto sin cargo</span>
        </a>
        <div className="t-caption mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-brand-gray">
          <a href={`tel:${contacto.telefonoTel}`} className="inline-flex items-center gap-2">
            <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
            {contacto.telefonoVisible}
          </a>
          <a href={contacto.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
            <InstagramIcon size={16} />
            {contacto.instagramHandle}
          </a>
        </div>
      </div>
    </div>
  );
}
