import type { PortfolioCase } from "@/types";

/**
 * Casos reais realizados pela Matsue.
 *
 * Use somente fotos e vídeos de atendimentos reais (nunca imagens geradas ou de banco de imagens).
 * Coloque os arquivos em /public/images/servicos e /public/videos e cadastre aqui.
 * Enquanto a lista estiver vazia, a seção "Serviços realizados" fica oculta em produção.
 *
 * Exemplo:
 * {
 *   id: "caso-01",
 *   title: "Vazamento na tubulação de retorno",
 *   city: "Cidade/UF",
 *   poolType: "Alvenaria com revestimento cerâmico",
 *   reportedProblem: "Nível baixando cerca de 2 cm por dia",
 *   identifiedOrigin: "Conexão da tubulação de retorno",
 *   caption: "Inspeção realizada em março de 2026",
 *   media: [
 *     { type: "image", src: "/images/servicos/caso-01-a.webp", alt: "Inspeção na borda da piscina", width: 1600, height: 1200 },
 *     { type: "video", src: "/videos/caso-01.mp4", poster: "/images/servicos/caso-01-poster.webp", alt: "Vídeo da inspeção", width: 1080, height: 1920 },
 *   ],
 * }
 */
export const portfolio: PortfolioCase[] = [];
