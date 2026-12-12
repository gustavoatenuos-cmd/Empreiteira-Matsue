import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { company } from "@/config/company";
import { formatCnpj } from "@/lib/format";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: `Condições de uso do site da ${company.name}.`,
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermsPage() {
  const owner = company.cnpj ? `${company.name} (CNPJ ${formatCnpj(company.cnpj)})` : company.name;

  return (
    <LegalPage
      title="Termos de uso"
      intro={`Ao navegar neste site, você concorda com as condições abaixo. Leia com atenção antes de utilizar o simulador e os demais recursos.`}
    >
      <h2>1. Sobre o site</h2>
      <p>
        Este site é mantido por {owner} e apresenta informações sobre o serviço de identificação e localização de vazamentos em piscinas. O
        conteúdo tem caráter informativo e não substitui a avaliação de um especialista.
      </p>

      <h2>2. Simulador de perda de água</h2>
      <p>
        O simulador apresenta uma estimativa da redução do volume de água com base nas medidas informadas por você. Evaporação, uso da piscina,
        chuvas e outros fatores podem influenciar o nível da água. O resultado não confirma a existência de vazamento e não representa
        diagnóstico.
      </p>

      <h2>3. Piscina interativa e pré-diagnóstico</h2>
      <p>
        A piscina interativa é uma ilustração esquemática: nem toda piscina possui todos os componentes apresentados. O pré-diagnóstico apenas
        organiza as informações que você fornece em uma mensagem para o WhatsApp e não gera diagnóstico automático.
      </p>

      <h2>4. Compromisso “Só paga se encontrar”</h2>
      <p>
        O compromisso refere-se ao serviço de detecção: a cobrança por esse serviço acontece somente quando o vazamento é localizado. Condições de
        deslocamento, região e visita, assim como qualquer serviço diferente da detecção, são informadas e combinadas no atendimento.
      </p>

      <h2>5. Contato pelo WhatsApp</h2>
      <p>
        Os botões de contato abrem o WhatsApp com uma mensagem sugerida, que você pode revisar antes de enviar. O uso do WhatsApp está sujeito aos
        termos e à política de privacidade do próprio aplicativo.
      </p>

      <h2>6. Propriedade intelectual</h2>
      <p>
        Textos, ilustrações, marcas e demais elementos do site pertencem a {company.name} ou a seus licenciantes e não podem ser reproduzidos sem
        autorização.
      </p>

      <h2>7. Links externos</h2>
      <p>O site pode conter links para serviços de terceiros. Não nos responsabilizamos pelo conteúdo ou pelas práticas desses serviços.</p>

      <h2>8. Alterações e legislação</h2>
      <p>
        Estes termos podem ser atualizados a qualquer momento. Aplica-se a legislação brasileira, em especial o Código de Defesa do Consumidor e a
        Lei Geral de Proteção de Dados.
      </p>
    </LegalPage>
  );
}
