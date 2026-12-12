import type { SVGProps } from "react";
import type { IconName } from "@/types";

/* Ícones vetoriais próprios do projeto (traço 1.6, grade 24px). */

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 24, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

const paths: Record<IconName, React.ReactNode> = {
  pool: (
    <>
      <path d="M9 14V5.5A2.5 2.5 0 0 0 6.5 3" />
      <path d="M15 14V5.5A2.5 2.5 0 0 0 12.5 3" />
      <path d="M9 7.5h6M9 11h6" />
      <path d="M3 17.5c1.5 0 1.5-1.1 3-1.1s1.5 1.1 3 1.1 1.5-1.1 3-1.1 1.5 1.1 3 1.1 1.5-1.1 3-1.1 1.5 1.1 3 1.1" />
      <path d="M3 21c1.5 0 1.5-1.1 3-1.1S7.5 21 9 21s1.5-1.1 3-1.1 1.5 1.1 3 1.1 1.5-1.1 3-1.1 1.5 1.1 3 1.1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 2.8v5.4c0 4.4-3 8-7 9.8-4-1.8-7-5.4-7-9.8V5.8L12 3z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </>
  ),
  pin: (
    <>
      <path d="M12 20.5s-6-5.2-6-10.2a6 6 0 1 1 12 0c0 5-6 10.2-6 10.2z" />
      <circle cx="12" cy="10.3" r="2.2" />
    </>
  ),
  chat: (
    <>
      <path d="M4 11.5a8 8 0 1 1 3.6 6.7L4 19.5l1.1-3.5A7.9 7.9 0 0 1 4 11.5z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth={2.4} />
    </>
  ),
  level: (
    <>
      <path d="M5 4v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4" />
      <path d="M5 7.5h14" strokeDasharray="1.6 2.2" />
      <path d="M5 13.5c1.2 0 1.8-.8 3.5-.8s2.3.8 3.5.8 1.8-.8 3.5-.8 2.3.8 3.5.8" />
      <path d="M12 8.6v2.4M10.6 9.8 12 11l1.4-1.2" />
    </>
  ),
  bill: (
    <>
      <path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 21V3z" />
      <path d="M12 6.8s-2.2 2.6-2.2 4a2.2 2.2 0 0 0 4.4 0c0-1.4-2.2-4-2.2-4z" />
      <path d="M9 16.5h6" />
    </>
  ),
  refill: (
    <>
      <path d="M3.5 6.5H10a3 3 0 0 1 3 3v1.5" />
      <path d="M7 6.5V4M5 4h4" />
      <path d="M13 14s-1.3 1.6-1.3 2.4a1.3 1.3 0 0 0 2.6 0c0-.8-1.3-2.4-1.3-2.4z" />
      <path d="M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1M15 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1" />
      <path d="M17.5 8v5M15 10.5h5" />
    </>
  ),
  moisture: (
    <>
      <path d="M3 17.5h18" />
      <path d="M6 17.5 4.5 20.5M11 17.5l-1.5 3M16 17.5l-1.5 3M21 17.5l-1.5 3" />
      <path d="M8 5.5s-2 2.4-2 3.7a2 2 0 0 0 4 0c0-1.3-2-3.7-2-3.7z" />
      <path d="M15.5 9s-1.6 1.9-1.6 2.9a1.6 1.6 0 0 0 3.2 0c0-1-1.6-2.9-1.6-2.9z" />
    </>
  ),
  pipe: (
    <>
      <path d="M3 7h7a6 6 0 0 1 6 6v8" />
      <path d="M3 12h7a1 1 0 0 1 1 1v8" />
      <path d="M3 5.5v8M9.5 21h8" />
      <path d="M19.5 3.5s-1.5 1.8-1.5 2.8a1.5 1.5 0 0 0 3 0c0-1-1.5-2.8-1.5-2.8z" />
    </>
  ),
  stain: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <path d="M3 9h7M3 14h5M10 4v5M15 4v3" />
      <path
        d="M13.4 11.2c1.6-.9 4.3-.1 4.3 1.9 0 1.9-1.2 2.8-2.6 2.7-1.4-.1-1.6 1.5-3.1 1.1-1.5-.4-1.3-2.3-.5-3.1.8-.8.5-1.8 1.9-2.6z"
        fill="currentColor"
        fillOpacity={0.18}
      />
    </>
  ),
};

export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  return <Svg {...props}>{paths[name]}</Svg>;
}

/** Representação reconhecível do WhatsApp (balão + fone), desenhada para o projeto. */
export function WhatsAppIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M12 2.6a9.4 9.4 0 0 0-8.1 14.2L2.6 21.4l4.7-1.2A9.4 9.4 0 1 0 12 2.6z"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <path
        d="M8.6 7.4c.4-.4 1-.4 1.3.1l1 1.6c.2.4.2.8-.1 1.1l-.7.7c.5 1.1 1.6 2.3 2.8 2.8l.7-.7c.3-.3.8-.4 1.1-.1l1.6 1c.5.3.5.9.1 1.3l-.8.8c-.6.6-1.5.8-2.3.5-2.6-1-4.6-3-5.6-5.6-.3-.8-.1-1.7.5-2.3z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Escudo com gota — símbolo do Compromisso Matsue. */
export function ShieldDrop({
  size = 48,
  className,
  title,
  gid = "sd",
}: {
  size?: number;
  className?: string;
  title?: string;
  /** Prefixo único dos gradientes quando há mais de um escudo na página. */
  gid?: string;
}) {
  const id = gid;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-stroke`} x1="12" y1="6" x2="52" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00C8E8" />
          <stop offset="1" stopColor="#008CFF" />
        </linearGradient>
        <linearGradient id={`${id}-drop`} x1="32" y1="18" x2="32" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5FE3F5" />
          <stop offset="1" stopColor="#008CFF" />
        </linearGradient>
      </defs>
      <path
        d="M32 5.5 53 13.6v15.6c0 13.2-8.7 23.6-21 29.3C19.7 52.8 11 42.4 11 29.2V13.6L32 5.5z"
        fill="#06192D"
        fillOpacity={0.35}
        stroke={`url(#${id}-stroke)`}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d="M32 17.5s-9 10.4-9 16.4a9 9 0 0 0 18 0c0-6-9-16.4-9-16.4z"
        fill={`url(#${id}-drop)`}
      />
      <path d="M27.6 35.2a4.6 4.6 0 0 0 3.6 4.1" stroke="#FFFFFF" strokeOpacity={0.85} strokeWidth={1.8} strokeLinecap="round" fill="none" />
    </svg>
  );
}
