import { DiagnosticTrigger } from "@/components/interactive/DiagnosticTrigger";
import { ShieldDrop } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { whatsappMessages } from "@/lib/whatsapp";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-final-titulo" className="on-dark relative overflow-hidden bg-[#05213f] py-24 text-white lg:py-32">
      {/* Fundo subaquático: luz vinda da superfície, cáusticas e profundidade */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a4f86_0%,#073766_35%,#06192d_100%)]" aria-hidden="true" />
      <div className="absolute -inset-[520px] animate-drift-slow opacity-[0.16] mix-blend-screen will-change-transform" aria-hidden="true">
        <div className="water-caustics h-full w-full bg-[size:520px_520px]" />
      </div>
      <div
        className="absolute inset-0 bg-[conic-gradient(from_180deg_at_50%_-10%,transparent_0deg,rgba(160,240,255,0.12)_12deg,transparent_24deg,rgba(160,240,255,0.08)_40deg,transparent_56deg,transparent_304deg,rgba(160,240,255,0.08)_320deg,transparent_336deg,rgba(160,240,255,0.12)_348deg,transparent_360deg)]"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-abyss to-transparent" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 id="cta-final-titulo" className="text-[clamp(2rem,3vw+0.9rem,3.25rem)] leading-[1.05] font-extrabold tracking-[-0.035em] text-white">
          Sua piscina já está perdendo água. <span className="block">Não deixe o prejuízo aumentar.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/75">
          Fale com a Matsue e descubra como funciona nosso serviço de localização de vazamentos em piscinas.
        </p>
        <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-cyan/30 bg-abyss/40 py-2 pr-5 pl-2 font-display text-[1.0625rem] font-bold text-cyan">
          <ShieldDrop size={34} gid="cta-shield" />
          Você só paga se encontrarmos.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton message={whatsappMessages.finalCta} section="chamada_final" size="lg" className="w-full sm:w-auto">
            Solicitar atendimento pelo WhatsApp
          </WhatsAppButton>
          <DiagnosticTrigger source="chamada_final" variant="outline-light" size="lg" className="w-full sm:w-auto">
            Fazer o pré-diagnóstico
          </DiagnosticTrigger>
        </div>
      </div>
    </section>
  );
}
