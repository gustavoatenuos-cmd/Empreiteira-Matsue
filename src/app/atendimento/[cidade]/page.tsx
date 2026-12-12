import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/layout/LegalPage";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { company } from "@/config/company";
import { publishableRegions } from "@/data/regions";

/**
 * Páginas regionais de SEO. Só existem para cidades cadastradas em src/data/regions.ts
 * com conteúdo próprio; qualquer outro endereço retorna 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return publishableRegions().map((r) => ({ cidade: r.slug }));
}

type Props = { params: Promise<{ cidade: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cidade } = await params;
  const region = publishableRegions().find((r) => r.slug === cidade);
  if (!region) return {};
  return {
    title: `Caça-vazamentos em piscinas em ${region.city}/${region.state}`,
    description: region.intro.slice(0, 155),
    alternates: { canonical: `/atendimento/${region.slug}` },
  };
}

export default async function RegionPage({ params }: Props) {
  const { cidade } = await params;
  const region = publishableRegions().find((r) => r.slug === cidade);
  if (!region) notFound();

  return (
    <LegalPage
      title={`Caça-vazamentos em piscinas em ${region.city}/${region.state}`}
      intro={region.intro}
      eyebrow="Região de atendimento"
      showUpdated={false}
    >
      <ul>
        {region.details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
      <p>Você só paga pelo serviço de detecção se encontrarmos o vazamento.</p>
      <div className="mt-8">
        <WhatsAppButton
          message={`Olá! Gostaria de saber se a ${company.name} atende minha piscina em ${region.city}/${region.state}.`}
          section={`regiao_${region.slug}`}
          size="lg"
        >
          Falar com um especialista
        </WhatsAppButton>
      </div>
    </LegalPage>
  );
}
