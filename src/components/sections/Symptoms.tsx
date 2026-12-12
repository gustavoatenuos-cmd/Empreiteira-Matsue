import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { sectionIds } from "@/config/navigation";
import { symptoms } from "@/data/symptoms";
import { whatsappMessages } from "@/lib/whatsapp";

export function Symptoms() {
  return (
    <section id={sectionIds.vazamentos} aria-labelledby="sinais-titulo" className="bg-white py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <p className="eyebrow">Fique atento aos sinais</p>
          <h2 id="sinais-titulo" className="mt-4 text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
            Sua piscina pode estar vazando sem você perceber.
          </h2>
          <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed">
            Alguns sinais podem indicar uma perda de água além da evaporação natural.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <WhatsAppButton message={whatsappMessages.symptoms} section="sintomas" size="lg">
              Estou com um desses problemas
            </WhatsAppButton>
            <Link
              href={`/#${sectionIds.calculadora}`}
              className="py-2 text-[0.9375rem] font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
            >
              Ou calcule quanta água sua piscina pode estar perdendo
            </Link>
          </div>
        </div>

        <ul className="grid border-t border-line sm:grid-cols-2">
          {symptoms.map((symptom, index) => (
            <li
              key={symptom.id}
              className={`flex gap-5 border-b border-line py-7 sm:py-9 ${index % 2 === 0 ? "sm:border-r sm:pr-8" : "sm:pl-8"}`}
            >
              <span className="relative grid size-13 shrink-0 place-items-center rounded-full border border-brand/20 text-brand">
                <span className="absolute inset-1.5 rounded-full bg-mist" aria-hidden="true" />
                <Icon name={symptom.icon} size={24} className="relative" />
              </span>
              <div>
                <h3 className="text-[1.125rem] leading-snug font-bold tracking-[-0.01em]">{symptom.title}</h3>
                <p className="mt-2 leading-relaxed">{symptom.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
