import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { DiagnosticTrigger } from "@/components/interactive/DiagnosticTrigger";
import { sectionIds } from "@/config/navigation";
import { whatsappMessages } from "@/lib/whatsapp";

const steps = [
  { title: "Entre em contato", text: "Conte pelo WhatsApp o que está acontecendo com a sua piscina." },
  { title: "Informe os detalhes", text: "Compartilhe as características da piscina e os sinais que você percebeu." },
  { title: "Inspeção especializada", text: "Realizamos a investigação para identificar a origem da perda de água." },
  { title: "Pagamento mediante resultado", text: "Você só paga pelo serviço de detecção se encontrarmos o vazamento." },
];

export function Process() {
  return (
    <section id={sectionIds.comoFunciona} aria-labelledby="processo-titulo" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <p className="eyebrow">Como funciona</p>
          <h2 id="processo-titulo" className="mt-4 text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
            Da suspeita à localização do vazamento.
          </h2>
        </div>

        <ol className="relative mt-14 grid gap-0 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {/* Linha de detecção que conecta as etapas */}
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-px bg-[linear-gradient(to_bottom,#0066cc_0%,#00c8e8_100%)] opacity-40 lg:top-6 lg:right-[calc(25%-42px)] lg:bottom-auto lg:left-6 lg:h-px lg:w-auto lg:bg-[linear-gradient(to_right,#0066cc_0%,#00c8e8_100%)]"
          />
          {steps.map((step, index) => {
            const last = index === steps.length - 1;
            return (
              <li key={step.title} className={`relative flex gap-5 pb-10 lg:flex-col lg:gap-6 lg:pb-0 ${last ? "pb-0" : ""}`}>
                <span
                  className={`relative z-10 grid size-12 shrink-0 place-items-center rounded-full font-display text-[0.9375rem] font-extrabold tabular-nums ${
                    last ? "bg-brand text-white shadow-[0_0_0_6px_rgba(0,102,204,0.14)]" : "border border-brand/25 bg-white text-brand"
                  }`}
                >
                  {last ? <Icon name="shield" size={22} /> : String(index + 1).padStart(2, "0")}
                </span>
                <div className={last ? "-mt-1 rounded-2xl bg-brand p-6 text-white lg:mt-0 lg:-ml-2" : "pt-2.5 lg:pt-0"}>
                  {last ? <p className="font-display text-[0.75rem] font-bold tracking-[0.14em] text-white uppercase">Etapa 04</p> : null}
                  <h3 className={`text-[1.1875rem] leading-snug font-bold tracking-[-0.01em] ${last ? "mt-1 text-white" : ""}`}>{step.title}</h3>
                  <p className={`mt-2 leading-relaxed ${last ? "text-white" : ""}`}>{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row sm:items-center">
          <WhatsAppButton message={whatsappMessages.process} section="como_funciona" size="lg">
            Solicitar atendimento
          </WhatsAppButton>
          <DiagnosticTrigger source="como_funciona" size="lg">
            Responder 4 perguntas antes
          </DiagnosticTrigger>
        </div>
      </Container>
    </section>
  );
}
