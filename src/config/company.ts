import type { CompanyConfig } from "@/types";

/**
 * Dados comerciais da Empreiteira Matsue — fonte única de verdade.
 *
 * Preencha somente informações confirmadas pelo cliente. Campos vazios ("" ou null)
 * não aparecem no site, no rodapé nem nos dados estruturados.
 *
 * Telefone e WhatsApp: DDI + DDD + número, só dígitos. A variável de ambiente
 * NEXT_PUBLIC_WHATSAPP_NUMBER, se definida, substitui o número abaixo (ex.: para testes).
 * Não escreva números de telefone em outros arquivos.
 */
const COMMERCIAL_NUMBER = "5543998700677"; // (43) 99870-0677

export const company: CompanyConfig = {
  name: "Empreiteira Matsue",
  shortName: "Matsue",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || COMMERCIAL_NUMBER,
  phone: COMMERCIAL_NUMBER,
  email: "",
  instagram: "",
  city: "",
  state: "",
  address: "",
  cnpj: "",
  googleBusinessUrl: "",
  mapEmbedUrl: "",
  serviceAreas: [],
  coverageDescription: "",
  businessHours: "",
  commercialConditions: "",
  experienceYears: null,
  completedServices: null,
  googleRating: null,
  googleReviewCount: null,
};

/**
 * Logotipo (recriado em vetor a partir da arte do cliente — scripts/build-logo.py)
 * e fotografias opcionais, usadas apenas se existirem em /public.
 */
export const media = {
  logoHorizontal: "/brand/logo-matsue-horizontal.svg",
  logoHorizontalWhite: "/brand/logo-matsue-horizontal-white.svg",
  logoStacked: "/brand/logo-matsue.svg",
  logoStackedWhite: "/brand/logo-matsue-white.svg",
  /** PNG para dados estruturados, redes sociais e Google. */
  logoPng: "/brand/logo-matsue.png",
  /** Fotografia real de piscina ou inspeção para o hero (opcional). */
  heroImage: "/images/hero.webp",
  heroImageAlt: "Piscina residencial com água cristalina",
  /** Foto do proprietário ou da equipe para a seção Sobre (opcional). */
  aboutImage: "/images/equipe.webp",
  aboutImageAlt: "Equipe da Empreiteira Matsue",
};
