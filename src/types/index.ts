/* Tipos compartilhados do projeto. */

export type CompanyConfig = {
  name: string;
  shortName: string;
  /** Número do WhatsApp com DDI e DDD, apenas dígitos (ex.: 55DDNNNNNNNNN). */
  whatsapp: string;
  phone: string;
  email: string;
  /** Usuário do Instagram, sem @. */
  instagram: string;
  city: string;
  state: string;
  address: string;
  cnpj: string;
  googleBusinessUrl: string;
  /** URL de incorporação do Google Maps (iframe "Incorporar um mapa"). */
  mapEmbedUrl: string;
  serviceAreas: string[];
  coverageDescription: string;
  businessHours: string;
  /** Condições de deslocamento, região e visita confirmadas pelo cliente. */
  commercialConditions: string;
  experienceYears: number | null;
  completedServices: number | null;
  googleRating: number | null;
  googleReviewCount: number | null;
};

export type BrandAsset = {
  src: string;
  width: number;
  height: number;
};

export type PoolShape = "retangular" | "quadrada" | "circular" | "irregular";

export type CalculatorField = "comprimento" | "largura" | "lado" | "diametro" | "area" | "reducao";

export type LossResult = {
  area: number;
  dailyDropCm: number;
  perDay: number;
  perWeek: number;
  perMonth: number;
  perYear: number;
  /** Queda ilustrativa do nível em 30 dias, sem reposição (cm). */
  monthlyDropCm: number;
  /** Caixas de água de 1.000 litros equivalentes à perda mensal. */
  tanksPerMonth: number;
};

export type Symptom = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string[];
};

export type PortfolioMedia =
  | { type: "image"; src: string; alt: string; width: number; height: number }
  | { type: "video"; src: string; poster: string; alt: string; width: number; height: number };

export type PortfolioCase = {
  id: string;
  title: string;
  city?: string;
  poolType?: string;
  reportedProblem?: string;
  identifiedOrigin?: string;
  caption?: string;
  media: PortfolioMedia[];
};

export type Testimonial = {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  /** Data no formato AAAA-MM-DD. */
  date: string;
  source: "Google";
  url?: string;
};

export type PoolPointId = "tubulacoes" | "retorno" | "ralo" | "iluminacao" | "estrutura" | "skimmer";

export type PoolPoint = {
  id: PoolPointId;
  number: string;
  title: string;
  description: string;
};

export type Region = {
  slug: string;
  city: string;
  state: string;
  /** Conteúdo próprio da página; páginas sem conteúdo exclusivo não são publicadas. */
  intro: string;
  details: string[];
};

export type IconName =
  | "pool"
  | "shield"
  | "pin"
  | "chat"
  | "level"
  | "bill"
  | "refill"
  | "moisture"
  | "pipe"
  | "stain";

export type AnalyticsEventName =
  | "page_view"
  | "whatsapp_click"
  | "hero_whatsapp_click"
  | "calculator_start"
  | "calculator_complete"
  | "calculator_whatsapp_click"
  | "pool_interaction"
  | "diagnostic_start"
  | "diagnostic_step"
  | "diagnostic_complete"
  | "diagnostic_whatsapp_click"
  | "faq_open"
  | "contact_click"
  | "scroll_50"
  | "scroll_90";

export type AnalyticsParams = {
  section?: string;
  button?: string;
  [key: string]: string | number | boolean | undefined;
};

export type ConsentState = {
  analytics: boolean;
  marketing: boolean;
};
