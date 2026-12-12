import type { Symptom } from "@/types";

export const symptoms: Symptom[] = [
  {
    id: "nivel",
    title: "Nível da água baixando",
    description: "Você percebe que o nível da piscina diminui com frequência.",
    icon: "level",
  },
  {
    id: "conta",
    title: "Conta de água aumentando",
    description: "O consumo de água aumentou sem uma explicação aparente.",
    icon: "bill",
  },
  {
    id: "reposicao",
    title: "Reposição constante",
    description: "Você precisa completar a piscina várias vezes.",
    icon: "refill",
  },
  {
    id: "umidade",
    title: "Umidade ao redor da piscina",
    description: "Existem áreas úmidas próximas à estrutura.",
    icon: "moisture",
  },
  {
    id: "tubulacao",
    title: "Suspeita de vazamento na tubulação",
    description: "Há sinais que podem indicar perda de água no sistema hidráulico.",
    icon: "pipe",
  },
  {
    id: "infiltracao",
    title: "Infiltrações próximas",
    description: "Surgiram manchas ou sinais de umidade nas áreas próximas à piscina.",
    icon: "stain",
  },
];
