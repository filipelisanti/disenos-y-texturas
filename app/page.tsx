import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Products } from "@/components/sections/Products";
import { Testimonials } from "@/components/sections/Testimonials";
import { Work } from "@/components/sections/Work";
import { hasMedia } from "@/lib/media";

export default function Page() {
  const logoAvailable = hasMedia("logo-isotipo.png");
  return (
    <>
      <Header logoAvailable={logoAvailable} />
      <main id="contenido">
        <Hero />
        <Products />
        <About />
        <Work />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer logoAvailable={logoAvailable} />
      <FloatingWhatsApp />
    </>
  );
}
