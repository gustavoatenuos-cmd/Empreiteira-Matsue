import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { company } from "@/config/company";
import { hasTracking } from "@/config/analytics";
import { formatCnpj } from "@/lib/format";
import { isWhatsAppConfigured } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: `Como a ${company.name} trata dados pessoais no site, em conformidade com a LGPD.`,
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PrivacyPage() {
  const controller = company.cnpj ? `${company.name}, inscrita no CNPJ ${formatCnpj(company.cnpj)}` : company.name;
  const contactChannels = [
    company.email ? `pelo e-mail ${company.email}` : "",
    isWhatsAppConfigured() ? "pelo WhatsApp informado no site" : "",
  ].filter(Boolean);

  return (
    <LegalPage
      title="Política de privacidade"
      intro={`Esta política explica quais dados pessoais podem ser tratados quando você navega no site da ${company.name} e como você pode exercer seus direitos previstos na Lei Geral de Proteção de Dados (Lei nº 13.709/2018).`}
    >
      <h2>1. Quem é o controlador</h2>
      <p>O controlador dos dados pessoais tratados neste site é {controller}.</p>

      <h2>2. Dados que podem ser tratados</h2>
      <ul>
        <li>
          <strong>Dados que você escolhe enviar pelo WhatsApp</strong>, como nome, telefone, cidade e informações sobre a sua piscina. O site apenas
          prepara a mensagem: o envio acontece no aplicativo WhatsApp, por sua iniciativa.
        </li>
        <li>
          <strong>Simulador e pré-diagnóstico:</strong> os valores digitados são processados somente no seu navegador e não são armazenados em
          servidores do site. Eles só são compartilhados se você decidir enviá-los pelo WhatsApp.
        </li>
        <li>
          <strong>Dados de navegação</strong>, como páginas visitadas, botões clicados, tipo de dispositivo e origem da visita (por exemplo,
          parâmetros de campanha), {hasTracking ? "coletados por ferramentas de medição somente com o seu consentimento." : "caso ferramentas de medição venham a ser ativadas, sempre mediante o seu consentimento."}
        </li>
      </ul>

      <h2>3. Para que usamos os dados</h2>
      <ul>
        <li>Responder às suas solicitações de atendimento e orçamento.</li>
        <li>Entender como o site é utilizado e melhorar a experiência de navegação.</li>
        <li>Medir o desempenho de anúncios, quando você autorizar cookies de marketing.</li>
        <li>Cumprir obrigações legais e regulatórias.</li>
      </ul>

      <h2>4. Cookies e ferramentas de terceiros</h2>
      <p>
        O site pode utilizar ferramentas como Google Tag Manager, Google Analytics, Google Ads e Meta Pixel. Essas ferramentas só são carregadas
        depois que você aceita os cookies correspondentes no aviso de privacidade, e você pode alterar sua escolha a qualquer momento pelo link
        “Preferências de cookies” no rodapé, quando disponível. Nenhum dado pessoal informado no simulador ou no pré-diagnóstico é enviado a
        essas ferramentas.
      </p>

      <h2>5. Compartilhamento</h2>
      <p>
        Não vendemos dados pessoais. Os dados podem ser tratados por fornecedores necessários ao funcionamento do site e da comunicação (como
        hospedagem, WhatsApp e ferramentas de medição autorizadas por você), ou compartilhados mediante obrigação legal ou ordem de autoridade
        competente.
      </p>

      <h2>6. Por quanto tempo guardamos</h2>
      <p>
        Os dados são mantidos pelo tempo necessário para cumprir as finalidades descritas nesta política ou para atender obrigações legais. Os
        dados de navegação seguem os prazos de retenção configurados nas ferramentas de medição.
      </p>

      <h2>7. Seus direitos</h2>
      <p>Você pode solicitar, a qualquer momento:</p>
      <ul>
        <li>confirmação da existência de tratamento e acesso aos dados;</li>
        <li>correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;</li>
        <li>portabilidade, informação sobre compartilhamentos e revogação do consentimento.</li>
      </ul>

      <h2>8. Segurança</h2>
      <p>
        Adotamos medidas técnicas e administrativas razoáveis para proteger os dados pessoais contra acessos não autorizados e situações
        acidentais ou ilícitas.
      </p>

      <h2>9. Contato</h2>
      <p>
        Para dúvidas sobre esta política ou para exercer seus direitos, entre em contato{" "}
        {contactChannels.length ? contactChannels.join(" ou ") : "pelos canais de atendimento informados no site"}.
      </p>

      <h2>10. Alterações</h2>
      <p>Esta política pode ser atualizada para refletir mudanças no site ou na legislação. A data da última atualização aparece no início da página.</p>
    </LegalPage>
  );
}
