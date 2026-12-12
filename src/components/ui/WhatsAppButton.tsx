"use client";

import type { ReactNode } from "react";
import { trackWhatsAppClick } from "@/lib/analytics";
import { showToast } from "@/lib/events";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { AnalyticsParams } from "@/types";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./Button";
import { WhatsAppIcon } from "./icons";

type Props = {
  message: string;
  /** Seção de origem, usada no rastreamento (ex.: "hero", "calculadora"). */
  section: string;
  /** Texto do botão para o rastreamento; por padrão, o texto visível. */
  trackLabel?: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: boolean;
  disabled?: boolean;
  disabledHint?: string;
  extraParams?: AnalyticsParams;
  onClick?: () => void;
  ariaLabel?: string;
};

export const WHATSAPP_PENDING_MESSAGE =
  process.env.NODE_ENV === "development"
    ? "WhatsApp não configurado: defina NEXT_PUBLIC_WHATSAPP_NUMBER no arquivo .env.local."
    : "O atendimento pelo WhatsApp estará disponível em breve.";

export function WhatsAppButton({
  message,
  section,
  trackLabel,
  children,
  variant = "whatsapp",
  size = "md",
  className = "",
  icon = true,
  disabled = false,
  disabledHint,
  extraParams,
  onClick,
  ariaLabel,
}: Props) {
  const url = disabled ? null : buildWhatsAppUrl(message);
  const label = trackLabel ?? (typeof children === "string" ? children : section);
  const classes = buttonClasses(variant, size, className);
  const content = (
    <>
      {icon ? <WhatsAppIcon size={size === "lg" ? 22 : 20} /> : null}
      <span>{children}</span>
    </>
  );

  if (disabled) {
    return (
      <button type="button" className={classes} aria-disabled="true" title={disabledHint} onClick={() => disabledHint && showToast(disabledHint)}>
        {content}
      </button>
    );
  }

  if (!url) {
    return (
      <button
        type="button"
        className={classes}
        aria-label={ariaLabel}
        data-whatsapp-pending="true"
        onClick={() => {
          showToast(WHATSAPP_PENDING_MESSAGE);
          if (process.env.NODE_ENV === "development") console.warn(`[whatsapp] ${WHATSAPP_PENDING_MESSAGE}`);
        }}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      aria-label={ariaLabel}
      data-section={section}
      onClick={() => {
        trackWhatsAppClick(section, label, extraParams);
        onClick?.();
      }}
    >
      {content}
    </a>
  );
}
