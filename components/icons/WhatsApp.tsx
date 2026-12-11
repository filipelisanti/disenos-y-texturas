import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { size?: number };

/** Ícono simple de WhatsApp en trazo, coherente con lucide (stroke 1.5). */
export function WhatsAppIcon({ size = 20, ...props }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M3.6 20.4l1.25-4.05A8.6 8.6 0 1 1 8.1 19.4z" />
      <path d="M9.1 8.4c.2-.4.45-.5.75-.5h.45c.2 0 .4.12.48.32l.68 1.6c.08.2.04.42-.1.58l-.5.58a.5.5 0 0 0-.06.58 6.2 6.2 0 0 0 2.62 2.62.5.5 0 0 0 .58-.06l.58-.5c.16-.14.38-.18.58-.1l1.6.68c.2.08.32.28.32.48v.45c0 .3-.1.55-.5.75-.62.32-1.55.42-2.68 0a8.3 8.3 0 0 1-4.84-4.84c-.42-1.13-.32-2.06 0-2.68z" />
    </svg>
  );
}
