import { CONSENT_STORAGE_KEY } from "@/config/analytics";
import type { ConsentState } from "@/types";

export const CONSENT_EVENT = "matsue:consent";
export const OPEN_CONSENT_EVENT = "matsue:open-consent";

type StoredConsent = ConsentState & { v: 1; updatedAt: string };

export function readConsent(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (parsed.v !== 1) return null;
    return { analytics: Boolean(parsed.analytics), marketing: Boolean(parsed.marketing) };
  } catch {
    return null;
  }
}

export function saveConsent(state: ConsentState): void {
  const record: StoredConsent = { ...state, v: 1, updatedAt: new Date().toISOString() };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    /* armazenamento indisponível: vale só para esta visita */
  }
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_EVENT, { detail: state }));
}

/** Formato do Google Consent Mode v2. */
export function toGoogleConsent(state: ConsentState) {
  const g = (on: boolean) => (on ? "granted" : "denied");
  return {
    analytics_storage: g(state.analytics),
    ad_storage: g(state.marketing),
    ad_user_data: g(state.marketing),
    ad_personalization: g(state.marketing),
  } as const;
}
