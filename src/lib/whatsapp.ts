import { company } from "@/config/company";
import type { LossResult } from "@/types";
import { formatLiters, formatNumber } from "./format";

/**
 * Normaliza o número para o formato do wa.me (DDI + DDD + número, só dígitos).
 * Números brasileiros sem DDI recebem 55. Retorna null se o número for inválido.
 */
export function normalizeWhatsAppNumber(raw: string | undefined | null): string | null {
  const digits = (raw ?? "").replace(/\D/g, "");
  if (!digits) return null;
  const withCountry = digits.length === 10 || digits.length === 11 ? `55${digits}` : digits;
  if (withCountry.startsWith("55")) {
    return withCountry.length === 12 || withCountry.length === 13 ? withCountry : null;
  }
  return withCountry.length >= 10 && withCountry.length <= 15 ? withCountry : null;
}

export function isWhatsAppConfigured(number: string = company.whatsapp): boolean {
  return normalizeWhatsAppNumber(number) !== null;
}

/** Gera https://wa.me/NUMERO?text=MENSAGEM. Retorna null quando o número não está configurado. */
export function buildWhatsAppUrl(message: string, number: string = company.whatsapp): string | null {
  const normalized = normalizeWhatsAppNumber(number);
  if (!normalized) return null;
  const text = message.trim();
  return text ? `https://wa.me/${normalized}?text=${encodeURIComponent(text)}` : `https://wa.me/${normalized}`;
}

/** Mensagens por origem do clique. */
export const whatsappMessages = {
  hero: "Olá! Minha piscina está perdendo água e gostaria de saber como funciona o serviço de caça-vazamentos.",
  header: "Olá! Gostaria de solicitar um orçamento para localizar o vazamento da minha piscina.",
  symptoms: "Olá! Identifiquei alguns sinais de possível vazamento na minha piscina. Gostaria de solicitar uma avaliação.",
  guarantee: "Olá! Vi que vocês só cobram se encontrarem o vazamento. Gostaria de entender como funciona o atendimento.",
  process: "Olá! Gostaria de solicitar um atendimento para localizar o vazamento da minha piscina.",
  serviceArea: "Olá! Gostaria de saber se vocês realizam caça-vazamentos em piscinas na minha cidade.",
  finalCta: "Olá! Minha piscina está perdendo água e gostaria de solicitar atendimento.",
  floating: "Olá! Encontrei a Matsue pelo site e gostaria de solicitar informações.",
  faq: "Olá! Tenho uma dúvida sobre o serviço de caça-vazamentos em piscinas.",
} as const;

export type WhatsAppOrigin = keyof typeof whatsappMessages;

export function calculatorMessage(result: LossResult): string {
  return (
    `Olá! Fiz a simulação no site da Matsue e minha piscina apresenta uma redução estimada de ` +
    `${formatLiters(result.perDay)} litros por dia (cerca de ${formatLiters(result.perMonth)} litros por mês). ` +
    `Gostaria de saber como funciona a avaliação.`
  );
}

export function poolPointMessage(pointTitle: string): string {
  return (
    `Olá! Vi a piscina interativa no site da Matsue e fiquei com dúvida sobre possível vazamento em: ` +
    `${pointTitle.toLowerCase()}. Gostaria de saber como funciona a avaliação.`
  );
}

export type DiagnosticAnswers = {
  poolType: string | null;
  signs: string[];
  duration: string | null;
  city: string;
};

const NOT_INFORMED = "Não informado";

export function diagnosticMessage(answers: DiagnosticAnswers): string {
  const city = answers.city.trim().replace(/\s+/g, " ").slice(0, 80);
  const lines = [
    "Olá! Preenchi o pré-diagnóstico no site da Matsue:",
    "",
    `• Tipo de piscina: ${answers.poolType ?? NOT_INFORMED}`,
    `• O que percebi: ${answers.signs.length ? answers.signs.join("; ") : NOT_INFORMED}`,
    `• Há quanto tempo: ${answers.duration ?? NOT_INFORMED}`,
    `• Cidade da piscina: ${city || NOT_INFORMED}`,
    "",
    "Gostaria de saber como funciona a avaliação.",
  ];
  return lines.join("\n");
}

export function describeTanks(tanksPerMonth: number): string {
  const n = formatNumber(tanksPerMonth, 1);
  const unit = tanksPerMonth > 0 && tanksPerMonth < 1.05 && n === "1" ? "caixa" : "caixas";
  return `Essa redução equivale a aproximadamente ${n} ${unit} de água de 1.000 litros por mês.`;
}
