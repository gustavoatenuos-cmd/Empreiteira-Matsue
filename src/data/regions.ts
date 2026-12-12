import type { Region } from "@/types";

/**
 * Páginas regionais de SEO (/atendimento/[cidade]).
 *
 * Só cadastre cidades realmente atendidas e com conteúdo próprio (intro + detalhes
 * diferentes para cada cidade). Páginas com texto repetido prejudicam o SEO.
 * Enquanto a lista estiver vazia, nenhuma página regional é publicada.
 *
 * Exemplo:
 * {
 *   slug: "nome-da-cidade-uf",
 *   city: "Nome da Cidade",
 *   state: "UF",
 *   intro: "Texto exclusivo sobre o atendimento nesta cidade.",
 *   details: ["Bairros ou regiões atendidas", "Informação local relevante"],
 * }
 */
export const regions: Region[] = [];

export function isPublishableRegion(region: Region): boolean {
  return Boolean(region.slug && region.city && region.state && region.intro.trim().length >= 120 && region.details.length > 0);
}

export function publishableRegions(): Region[] {
  const seenIntros = new Set<string>();
  return regions.filter((region) => {
    if (!isPublishableRegion(region)) return false;
    const key = region.intro.trim().toLowerCase();
    if (seenIntros.has(key)) return false;
    seenIntros.add(key);
    return true;
  });
}
