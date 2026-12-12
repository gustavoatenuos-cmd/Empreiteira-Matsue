import { ATTRIBUTION_STORAGE_KEY } from "@/config/analytics";

export const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export const CLICK_ID_KEYS = ["gclid", "fbclid"] as const;

type CampaignKey = (typeof CAMPAIGN_KEYS)[number];
type ClickIdKey = (typeof CLICK_ID_KEYS)[number];

export type Attribution = Partial<Record<CampaignKey | ClickIdKey, string>> & {
  landing_page?: string;
  captured_at?: string;
};

const MAX_VALUE_LENGTH = 150;

function clean(value: string | null): string | undefined {
  if (!value) return undefined;
  const v = value.trim().slice(0, MAX_VALUE_LENGTH);
  return v || undefined;
}

/** Extrai parâmetros de campanha e identificadores de clique de uma query string. */
export function parseAttribution(search: string): Attribution {
  const params = new URLSearchParams(search);
  const out: Attribution = {};
  for (const key of [...CAMPAIGN_KEYS, ...CLICK_ID_KEYS]) {
    const value = clean(params.get(key));
    if (value) out[key] = value;
  }
  return out;
}

function safeStorage(): Storage | null {
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

/**
 * Captura a atribuição da visita (primeiro toque da sessão).
 * Fica apenas no navegador do visitante; pronta para integrações futuras (CRM, n8n).
 */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const storage = safeStorage();
  const fresh = parseAttribution(window.location.search);
  const hasFresh = Object.keys(fresh).length > 0;

  try {
    const stored = storage?.getItem(ATTRIBUTION_STORAGE_KEY);
    if (stored && !hasFresh) return JSON.parse(stored) as Attribution;
  } catch {
    /* armazenamento indisponível */
  }

  if (!hasFresh) return {};
  const record: Attribution = {
    ...fresh,
    landing_page: window.location.pathname,
    captured_at: new Date().toISOString(),
  };
  try {
    storage?.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(record));
  } catch {
    /* armazenamento indisponível */
  }
  return record;
}

export function getAttribution(): Attribution {
  const storage = safeStorage();
  try {
    const stored = storage?.getItem(ATTRIBUTION_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Attribution) : {};
  } catch {
    return {};
  }
}

/** Apenas os parâmetros UTM — os únicos enviados junto aos eventos de analytics. */
export function campaignParams(attribution: Attribution = getAttribution()): Partial<Record<CampaignKey, string>> {
  const out: Partial<Record<CampaignKey, string>> = {};
  for (const key of CAMPAIGN_KEYS) {
    const value = attribution[key];
    if (value) out[key] = value;
  }
  return out;
}
