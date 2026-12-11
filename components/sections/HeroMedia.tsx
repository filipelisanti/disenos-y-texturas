"use client";

import { Media } from "@/components/ui/Media";
import { useMediaQuery } from "@/lib/hooks";

type Avail = Record<string, boolean>;

/** Fondo del hero: poster por CSS (sin salto en SSR) y video elegido con matchMedia. */
export function HeroMedia({ avail }: { avail: Avail }) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const alt = "Cortinas de gasa clara moviéndose con la brisa a contraluz del sol de la tarde";
  return (
    <>
      <Media
        id="IMG-01"
        file="hero-cortinas.jpg"
        available={avail["hero-cortinas.jpg"]}
        alt={alt}
        sizes="100vw"
        priority
        objectPosition="60% center"
        className="!absolute inset-0 hidden md:block"
        video={{ id: "VID-01", file: "hero-cortinas.mp4", available: avail["hero-cortinas.mp4"], enabled: !isMobile }}
      />
      <Media
        id="IMG-02"
        file="hero-cortinas-mobile.jpg"
        available={avail["hero-cortinas-mobile.jpg"]}
        alt={alt}
        sizes="100vw"
        priority
        objectPosition="60% center"
        className="!absolute inset-0 md:hidden"
        video={{
          id: "VID-02",
          file: "hero-cortinas-mobile.mp4",
          available: avail["hero-cortinas-mobile.mp4"],
          enabled: isMobile,
        }}
      />
    </>
  );
}
