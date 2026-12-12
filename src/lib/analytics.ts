import { analyticsConfig, usesGtm } from "@/config/analytics";
import type { AnalyticsEventName, AnalyticsParams } from "@/types";
import { campaignParams } from "./attribution";

/**
 * Camada central de eventos.
 *
 * - Todo evento vai para o dataLayer (lido pelo GTM, que respeita o consentimento).
 * - Sem GTM, o evento também vai para o gtag (GA4/Google Ads) se carregado.
 * - Meta Pixel recebe apenas eventos de intenção de contato como "Contact" (nunca "Lead"
 *   ou "Purchase": clique no WhatsApp não é venda nem lead validado).
 * - Nenhum dado pessoal é enviado: só seção, botão, página, horário e UTMs.
 */

type DataLayerEvent = Record<string, unknown> & { event: string };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const DEDUPE_WINDOW_MS = 1000;
const recent = new Map<string, number>();
const once = new Set<string>();

/** Eventos que o Meta Pixel recebe como intenção de contato. */
const META_CONTACT_EVENTS: ReadonlySet<AnalyticsEventName> = new Set(["whatsapp_click", "contact_click"]);

export function buildEventPayload(name: AnalyticsEventName, params: AnalyticsParams = {}): DataLayerEvent {
  const payload: DataLayerEvent = {
    event: name,
    event_section: params.section,
    event_button: params.button,
    page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
    event_time: new Date().toISOString(),
    ...campaignParams(),
  };
  for (const [key, value] of Object.entries(params)) {
    if (key === "section" || key === "button" || value === undefined) continue;
    payload[key] = value;
  }
  return payload;
}

/** Retorna true se o evento é duplicado (mesmo nome/seção/botão em menos de 1s). */
export function isDuplicate(key: string, now = Date.now()): boolean {
  const last = recent.get(key);
  recent.set(key, now);
  return last !== undefined && now - last < DEDUPE_WINDOW_MS;
}

export function track(name: AnalyticsEventName, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;
  const key = `${name}|${params.section ?? ""}|${params.button ?? ""}|${params.point ?? ""}|${params.step ?? ""}`;
  if (isDuplicate(key)) return;

  const payload = buildEventPayload(name, params);
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);

  if (!usesGtm && typeof window.gtag === "function" && name !== "page_view") {
    const { event: _event, ...rest } = payload;
    void _event;
    window.gtag("event", name, rest);
  }

  if (analyticsConfig.metaPixelId && typeof window.fbq === "function" && META_CONTACT_EVENTS.has(name)) {
    window.fbq("track", "Contact", { content_name: params.section ?? "site" });
  }

  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", payload);
  }
}

/** Dispara o evento apenas uma vez por carregamento de página. */
export function trackOnce(name: AnalyticsEventName, params: AnalyticsParams = {}, onceKey: string = name): void {
  if (once.has(onceKey)) return;
  once.add(onceKey);
  track(name, params);
}

/** Clique em WhatsApp: evento genérico + evento específico da origem, quando houver. */
const SPECIFIC_WHATSAPP_EVENTS: Partial<Record<string, AnalyticsEventName>> = {
  hero: "hero_whatsapp_click",
  calculadora: "calculator_whatsapp_click",
  pre_diagnostico: "diagnostic_whatsapp_click",
};

export function trackWhatsAppClick(section: string, button: string, extra: AnalyticsParams = {}): void {
  track("whatsapp_click", { ...extra, section, button });
  const specific = SPECIFIC_WHATSAPP_EVENTS[section];
  if (specific) track(specific, { ...extra, section, button });
}

/** Apenas para testes. */
export function __resetAnalyticsState(): void {
  recent.clear();
  once.clear();
}
