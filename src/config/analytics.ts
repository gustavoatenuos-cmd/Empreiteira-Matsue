/**
 * Identificadores de rastreamento. Configure em variáveis de ambiente (.env.example).
 * Identificadores com formato inválido são ignorados — nada é instalado com valores fictícios.
 */
const patterns = {
  gtmId: /^GTM-[A-Z0-9]{4,12}$/,
  ga4Id: /^G-[A-Z0-9]{4,16}$/,
  googleAdsId: /^AW-\d{6,14}$/,
  metaPixelId: /^\d{10,20}$/,
} as const;

function valid(value: string | undefined, pattern: RegExp): string {
  const v = (value ?? "").trim();
  return pattern.test(v) ? v : "";
}

export const analyticsConfig = {
  gtmId: valid(process.env.NEXT_PUBLIC_GTM_ID, patterns.gtmId),
  ga4Id: valid(process.env.NEXT_PUBLIC_GA4_ID, patterns.ga4Id),
  googleAdsId: valid(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, patterns.googleAdsId),
  metaPixelId: valid(process.env.NEXT_PUBLIC_META_PIXEL_ID, patterns.metaPixelId),
};

/** Há alguma ferramenta de rastreamento configurada (exige consentimento)? */
export const hasTracking = Object.values(analyticsConfig).some(Boolean);

/** Com GTM ativo, GA4, Google Ads e Meta Pixel devem ser configurados dentro do GTM. */
export const usesGtm = Boolean(analyticsConfig.gtmId);

export const CONSENT_STORAGE_KEY = "matsue-consent-v1";
export const ATTRIBUTION_STORAGE_KEY = "matsue-attribution-v1";
