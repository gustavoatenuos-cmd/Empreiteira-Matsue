import { LinkButton } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { media } from "@/config/company";
import { sectionIds } from "@/config/navigation";
import { getPublicImage } from "@/lib/assets";
import { whatsappMessages } from "@/lib/whatsapp";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  const photo = getPublicImage(media.heroImage);

  return (
    <section id={sectionIds.inicio} aria-labelledby="hero-titulo" className="on-dark relative overflow-hidden bg-abyss text-white">
      {/* Textura subaquática discreta no lado do conteúdo */}
      <div className="water-caustics pointer-events-none absolute inset-0 bg-[size:480px_480px] opacity-[0.045]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_0%_100%,rgba(0,102,204,0.28),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
        <div className="relative z-10 flex flex-col justify-center px-5 pt-9 pb-10 sm:px-8 sm:pt-14 lg:py-20 lg:pr-8 lg:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))]">
          <p className="eyebrow">Especialistas em caça-vazamentos em piscinas</p>
          <h1
            id="hero-titulo"
            className="mt-5 text-[clamp(2.25rem,4.6vw+0.6rem,4.75rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-white"
          >
            Sua piscina está <span className="sm:block">perdendo água?</span>
          </h1>
          <p className="mt-5 max-w-[30rem] font-display text-[clamp(1.25rem,1.1vw+0.95rem,1.75rem)] leading-[1.2] font-bold tracking-[-0.015em] text-cyan">
            Você só paga se encontrarmos o vazamento.
          </p>
          <p className="mt-5 max-w-[33rem] text-[1.0625rem] leading-relaxed text-white/72">
            A Matsue identifica a origem do vazamento da sua piscina para que você possa evitar desperdícios de água e gastos desnecessários.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton message={whatsappMessages.hero} section="hero" size="lg">
              Falar com um especialista
            </WhatsAppButton>
            <LinkButton href={`/#${sectionIds.calculadora}`} variant="outline-light" size="lg">
              Calcular minha perda de água
            </LinkButton>
          </div>
          <p className="mt-4 text-sm text-white/60">Atendimento direto pelo WhatsApp.</p>
        </div>

        <HeroVisual photo={photo} photoAlt={media.heroImageAlt} />
      </div>
    </section>
  );
}
