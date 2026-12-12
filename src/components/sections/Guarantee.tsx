import { Check } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { company } from "@/config/company";
import { sectionIds } from "@/config/navigation";
import { whatsappMessages } from "@/lib/whatsapp";

const commitments = ["Atendimento especializado.", "Transparência na contratação.", "Pagamento condicionado à localização."];

/** Emblema grande do compromisso: escudo com gota, anéis de detecção e régua técnica. */
function GuaranteeEmblem() {
  return (
    <svg viewBox="0 0 420 420" className="h-auto w-full max-w-[420px]" aria-hidden="true">
      <defs>
        <linearGradient id="ge-stroke" x1="90" y1="40" x2="330" y2="390" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00C8E8" />
          <stop offset="1" stopColor="#0066CC" />
        </linearGradient>
        <linearGradient id="ge-fill" x1="210" y1="60" x2="210" y2="380" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0B2545" />
          <stop offset="1" stopColor="#06192D" />
        </linearGradient>
        <linearGradient id="ge-drop" x1="210" y1="130" x2="210" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7CEBFA" />
          <stop offset="0.55" stopColor="#00A9E8" />
          <stop offset="1" stopColor="#0066CC" />
        </linearGradient>
        <radialGradient id="ge-halo">
          <stop offset="0" stopColor="#00C8E8" stopOpacity="0.28" />
          <stop offset="1" stopColor="#00C8E8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="215" r="200" fill="url(#ge-halo)" />
      {[178, 150, 122].map((r, i) => (
        <circle key={r} cx="210" cy="215" r={r} fill="none" stroke="#00C8E8" strokeOpacity={0.12 + i * 0.06} strokeDasharray={i === 0 ? "2 8" : undefined} />
      ))}
      {/* Marcas de régua no anel externo */}
      {Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2;
        const r1 = 190;
        const r2 = i % 4 === 0 ? 200 : 195;
        return (
          <line
            key={i}
            x1={210 + Math.cos(a) * r1}
            y1={215 + Math.sin(a) * r1}
            x2={210 + Math.cos(a) * r2}
            y2={215 + Math.sin(a) * r2}
            stroke="#FFFFFF"
            strokeOpacity="0.28"
          />
        );
      })}
      <path
        d="M210 62 L318 104 V184 C318 252 273 306 210 336 C147 306 102 252 102 184 V104 Z"
        fill="url(#ge-fill)"
        stroke="url(#ge-stroke)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M210 80 L302 116 V184 C302 242 265 288 210 316 C155 288 118 242 118 184 V116 Z"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.1"
        strokeWidth="1.5"
      />
      <path d="M210 128 C210 128 162 182 162 214 A48 48 0 0 0 258 214 C258 182 210 128 210 128 Z" fill="url(#ge-drop)" />
      <path d="M186 222 A25 25 0 0 0 206 246" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Guarantee() {
  return (
    <section id={sectionIds.compromisso} aria-labelledby="compromisso-titulo" className="on-dark relative overflow-hidden bg-abyss py-20 text-white lg:py-28">
      <div className="water-caustics pointer-events-none absolute inset-0 bg-[size:640px_640px] opacity-[0.06]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_70%_at_20%_50%,rgba(0,102,204,0.32),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20 lg:px-10">
        <div className="mx-auto w-[min(78vw,420px)] lg:mx-0 lg:w-full">
          <GuaranteeEmblem />
        </div>

        <div>
          <p className="eyebrow">Compromisso Matsue</p>
          <h2
            id="compromisso-titulo"
            className="mt-5 text-[clamp(2.25rem,3.3vw+0.8rem,3.625rem)] leading-[1] font-extrabold tracking-[-0.04em] text-white"
          >
            Se não encontrarmos, <span className="block text-cyan">você não paga.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-white/75">
            Entendemos a preocupação de contratar um serviço sem saber se o problema será localizado. Por isso, a cobrança pelo serviço de detecção
            acontece somente quando encontramos o vazamento da sua piscina.
          </p>

          <ul className="mt-8 grid gap-3.5">
            {commitments.map((item) => (
              <li key={item} className="flex items-center gap-3.5 font-display text-[1.0625rem] font-semibold text-white">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan ring-1 ring-cyan/40">
                  <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                </span>
                {item.replace(/\.$/, "")}
              </li>
            ))}
          </ul>

          {company.commercialConditions ? (
            <p className="mt-8 max-w-xl border-l-2 border-cyan/60 pl-4 text-[0.9375rem] leading-relaxed text-white/70">{company.commercialConditions}</p>
          ) : null}

          <div className="mt-10">
            <WhatsAppButton message={whatsappMessages.guarantee} section="compromisso" size="lg">
              Conversar com um especialista
            </WhatsAppButton>
            <p className="mt-4 text-[0.8125rem] text-white/55">
              O compromisso se refere ao serviço de detecção. Condições de visita e região são confirmadas no atendimento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
