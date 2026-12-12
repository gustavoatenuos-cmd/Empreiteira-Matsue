export const sectionIds = {
  inicio: "inicio",
  vazamentos: "vazamentos",
  calculadora: "calculadora",
  piscina: "onde-vaza",
  comoFunciona: "como-funciona",
  compromisso: "compromisso",
  servicos: "servicos",
  sobre: "sobre",
  avaliacoes: "avaliacoes",
  regiao: "regiao",
  duvidas: "duvidas",
  contato: "contato",
} as const;

export const mainNavigation = [
  { label: "Início", href: `/#${sectionIds.inicio}` },
  { label: "Vazamentos", href: `/#${sectionIds.vazamentos}` },
  { label: "Calculadora", href: `/#${sectionIds.calculadora}` },
  { label: "Como funciona", href: `/#${sectionIds.comoFunciona}` },
  { label: "Sobre nós", href: `/#${sectionIds.sobre}` },
  { label: "Dúvidas", href: `/#${sectionIds.duvidas}` },
] as const;

export const legalNavigation = [
  { label: "Política de privacidade", href: "/politica-de-privacidade" },
  { label: "Termos de uso", href: "/termos-de-uso" },
] as const;
