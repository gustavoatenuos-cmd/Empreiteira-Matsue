import type { CompanyConfig } from "@/types";

/**
 * Dados comerciais da Empreiteira Matsue — fonte única de verdade.
 *
 * Preencha somente informações confirmadas pelo cliente. Campos vazios ("" ou null)
 * não aparecem no site, no rodapé nem nos dados estruturados.
 *
 * O WhatsApp é lido da variável de ambiente NEXT_PUBLIC_WHATSAPP_NUMBER
 * (veja .env.example). Não escreva números de telefone em outros arquivos.
 */
export const company: CompanyConfig = {
  name: "Empreiteira Matsue",
  shortName: "Matsue",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  phone: "",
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

/** Arquivos opcionais de mídia. Só são usados se existirem em /public. */
export const media = {
  logo: "/brand/logo-matsue.png",
  logoWhite: "/brand/logo-matsue-white.png",
  favicon: "/brand/favicon.png",
  /** Fotografia real de piscina ou inspeção para o hero (opcional). */
  heroImage: "/images/hero.webp",
  heroImageAlt: "Piscina residencial com água cristalina",
  /** Foto do proprietário ou da equipe para a seção Sobre (opcional). */
  aboutImage: "/images/equipe.webp",
  aboutImageAlt: "Equipe da Empreiteira Matsue",
};
