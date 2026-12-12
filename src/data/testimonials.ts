import type { Testimonial } from "@/types";

/**
 * Avaliações reais do Google (copie nome, nota, comentário e data exatamente como publicados).
 * Nunca invente depoimentos. Enquanto a lista estiver vazia, a seção fica oculta.
 *
 * Integração futura: substitua esta lista por uma busca à API do Google Business Profile
 * (ou ao seu sistema de automação) mantendo o tipo Testimonial.
 *
 * Exemplo:
 * { id: "g-01", name: "Nome do cliente", rating: 5, comment: "Texto da avaliação.", date: "2026-11-20", source: "Google" }
 */
export const testimonials: Testimonial[] = [];
