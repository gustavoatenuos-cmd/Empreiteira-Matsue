import type { PoolPoint } from "@/types";

/**
 * Pontos da piscina interativa. Textos informativos: não representam diagnóstico
 * e nem toda piscina possui todos esses componentes.
 */
export const poolPoints: PoolPoint[] = [
  {
    id: "tubulacoes",
    number: "01",
    title: "Tubulações",
    description:
      "Uma perda de água pode ocorrer em tubulações e conexões do sistema hidráulico da piscina, que ficam enterradas e não aparecem a olho nu.",
  },
  {
    id: "retorno",
    number: "02",
    title: "Dispositivos de retorno",
    description:
      "Os retornos devolvem à piscina a água que passou pelo filtro. Vedações e encaixes nesses pontos também podem apresentar perda de água.",
  },
  {
    id: "ralo",
    number: "03",
    title: "Ralo de fundo",
    description:
      "Instalado na parte mais funda, o ralo se conecta à tubulação de sucção. Por ficar no fundo, uma perda nessa região costuma ser difícil de perceber.",
  },
  {
    id: "iluminacao",
    number: "04",
    title: "Iluminação",
    description:
      "Refletores instalados na parede da piscina possuem passagens e vedações que, em alguns casos, podem permitir a saída de água.",
  },
  {
    id: "estrutura",
    number: "05",
    title: "Estrutura da piscina",
    description:
      "Paredes, fundo e revestimento formam o corpo da piscina. Trincas, fissuras ou falhas de vedação podem permitir a passagem de água.",
  },
  {
    id: "skimmer",
    number: "06",
    title: "Skimmer",
    description:
      "O skimmer fica na linha d'água e recolhe a sujeira da superfície. A junção entre a peça e a parede é um dos pontos que podem apresentar perda.",
  },
];
