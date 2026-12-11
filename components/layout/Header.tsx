"use client";

import { Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { contacto, navLinks } from "@/data/contacto";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsApp";
import { Isotipo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";

export function Header({ logoAvailable }: { logoAvailable: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Link activo según la sección que cruza el centro del viewport
  useEffect(() => {
    const ids = ["inicio", ...navLinks.map((l) => l.href.slice(1))];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "inicio" ? null : `#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const solid = scrolled;
  const textColor = solid ? "text-ink" : "text-on-dark";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 border-b transition-[background-color,border-color,color] duration-[250ms] lg:h-[76px] ${
        solid ? "border-line bg-[var(--header-glass)] backdrop-blur-[12px]" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-site flex h-full items-center justify-between gap-6 lg:gap-4 xl:gap-6">
        <a
          href="#inicio"
          className={`flex items-center gap-2.5 rounded-sm transition-colors duration-[250ms] ${textColor}`}
        >
          <Isotipo size={36} available={logoAvailable} surface={solid ? "light" : "dark"} />
          <span className="whitespace-nowrap font-serif text-[18px] font-medium leading-none tracking-[-0.01em] sm:text-[20px]">
            {contacto.marca}
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-7">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`group relative block whitespace-nowrap py-2 text-[15px] font-medium leading-none tracking-[0.01em] transition-colors duration-[250ms] ${textColor}`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-amber transition-transform duration-200 ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pedí presupuesto por WhatsApp"
            className="btn btn-primary btn--compact hidden px-5 sm:inline-flex lg:w-11 lg:px-0 xl:w-auto xl:px-5"
          >
            <WhatsAppIcon size={18} />
            {/* En laptop (1024–1279) queda solo el ícono para que entren los 6 links */}
            <span className="lg:hidden xl:inline">Pedí presupuesto</span>
          </a>
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-[250ms] lg:hidden ${textColor}`}
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          burgerRef.current?.focus();
        }}
        logoAvailable={logoAvailable}
      />
    </header>
  );
}
