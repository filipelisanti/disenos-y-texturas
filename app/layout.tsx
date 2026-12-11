import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { contacto } from "@/data/contacto";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// Definir NEXT_PUBLIC_SITE_URL con el dominio definitivo para que og:image sea absoluto.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "Diseños y Texturas — Cortinas técnicas a medida en Zona Sur y CABA";
const description =
  "Asesoramos, confeccionamos a medida e instalamos cortinas técnicas y de tela en Zona Sur del Gran Buenos Aires y CABA: rollers, screen, blackout, verticales, orientales, venecianas y motorizadas. Presupuesto sin cargo.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: contacto.marca,
    title,
    description,
    // Usar una imagen OG propia cuando exista
    images: [{ url: "/media/hero-cortinas.jpg", width: 1920, height: 1080, alt: "Cortinas a medida de Diseños y Texturas" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/media/hero-cortinas.jpg"] },
  icons: { icon: "/media/logo-isotipo.png" },
};

export const viewport: Viewport = {
  themeColor: "#2E292B",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: contacto.marca,
  description: contacto.bajada,
  telephone: contacto.telefonoTel,
  url: siteUrl,
  image: `${siteUrl}/media/hero-cortinas.jpg`,
  logo: `${siteUrl}/media/logo-isotipo.png`,
  areaServed: ["Zona Sur, Gran Buenos Aires", "CABA"],
  sameAs: [contacto.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#contenido"
          className="sr-only z-[70] rounded-pill bg-amber px-5 py-3 font-semibold text-on-amber focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Saltar al contenido
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
