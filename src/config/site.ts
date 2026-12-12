function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl(),
  locale: "pt_BR",
  title: "Caça-Vazamentos em Piscinas | Empreiteira Matsue",
  description:
    "Sua piscina está perdendo água? A Matsue localiza vazamentos em piscinas. Você só paga se encontrarmos. Solicite atendimento pelo WhatsApp.",
  keywords: [
    "caça-vazamentos em piscinas",
    "vazamento em piscina",
    "piscina perdendo água",
    "piscina baixando água",
    "detecção de vazamentos em piscinas",
    "localização de vazamentos em piscinas",
    "empresa de caça-vazamentos em piscina",
    "como descobrir vazamento em piscina",
  ],
  legalUpdatedAt: "12 de dezembro de 2026",
};
