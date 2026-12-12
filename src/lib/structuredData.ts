import { company, media } from "@/config/company";
import { site } from "@/config/site";
import type { FaqItem } from "@/types";
import { normalizeWhatsAppNumber } from "./whatsapp";

type JsonLd = Record<string, unknown>;

function telephone(): string | undefined {
  const raw = company.phone || company.whatsapp;
  const normalized = normalizeWhatsAppNumber(raw);
  return normalized ? `+${normalized}` : undefined;
}

/** LocalBusiness só é publicado com dados reais mínimos (cidade + algum contato). */
export function hasLocalBusinessData(): boolean {
  return Boolean(company.city && company.state && (telephone() || company.email || company.address));
}

function areaServed(): JsonLd[] | undefined {
  if (company.serviceAreas.length === 0) return undefined;
  return company.serviceAreas.map((name) => ({ "@type": "City", name }));
}

function sameAs(): string[] | undefined {
  const links = [
    company.instagram ? `https://www.instagram.com/${company.instagram.replace(/^@/, "")}/` : "",
    company.googleBusinessUrl,
  ].filter(Boolean);
  return links.length ? links : undefined;
}

function clean<T extends JsonLd>(obj: T): T {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== "")) as T;
}

export function buildStructuredData(faq: FaqItem[]): JsonLd {
  const businessId = `${site.url}/#empresa`;
  const local = hasLocalBusinessData();

  const business = clean({
    "@type": local ? "HomeAndConstructionBusiness" : "Organization",
    "@id": businessId,
    name: company.name,
    url: site.url,
    logo: `${site.url}${media.logoPng}`,
    image: `${site.url}${media.logoPng}`,
    description: site.description,
    telephone: telephone(),
    email: company.email || undefined,
    sameAs: sameAs(),
    areaServed: areaServed(),
    address: local
      ? clean({
          "@type": "PostalAddress",
          streetAddress: company.address || undefined,
          addressLocality: company.city,
          addressRegion: company.state,
          addressCountry: "BR",
        })
      : undefined,
  });

  const service = clean({
    "@type": "Service",
    "@id": `${site.url}/#servico`,
    name: "Caça-vazamentos em piscinas",
    serviceType: "Detecção e localização de vazamentos em piscinas",
    description:
      "Identificação e localização da origem de vazamentos em piscinas. A cobrança pelo serviço de detecção acontece somente quando o vazamento é encontrado.",
    provider: { "@id": businessId },
    areaServed: areaServed(),
    url: site.url,
  });

  const website = {
    "@type": "WebSite",
    "@id": `${site.url}/#site`,
    url: site.url,
    name: company.name,
    inLanguage: "pt-BR",
    publisher: { "@id": businessId },
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${site.url}/#duvidas`,
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.join(" ") },
    })),
  };

  return { "@context": "https://schema.org", "@graph": [website, business, service, faqPage] };
}

/** Serializa JSON-LD com segurança para <script type="application/ld+json">. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
