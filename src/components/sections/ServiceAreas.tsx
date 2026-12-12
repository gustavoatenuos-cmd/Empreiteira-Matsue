import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { company } from "@/config/company";
import { sectionIds } from "@/config/navigation";
import { whatsappMessages } from "@/lib/whatsapp";

/** Região de atendimento: mostra apenas dados confirmados; sem dados, convida a consultar. */
export function ServiceAreas() {
  const base = [company.city, company.state].filter(Boolean).join("/");
  const hasRegionalInfo = Boolean(base || company.serviceAreas.length || company.coverageDescription);
  const hasMap = /^https:\/\/(www\.)?google\.com\/maps\/embed/.test(company.mapEmbedUrl);

  return (
    <section id={sectionIds.regiao} aria-labelledby="regiao-titulo" className="border-t border-line bg-mist py-16 lg:py-20">
      <Container className={`grid items-center gap-10 ${hasMap ? "lg:grid-cols-2 lg:gap-16" : "lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16"}`}>
        <div>
          <p className="eyebrow">Região de atendimento</p>
          <h2 id="regiao-titulo" className="mt-4 text-[clamp(1.75rem,1.8vw+1.1rem,2.5rem)] leading-[1.1] font-extrabold tracking-[-0.025em]">
            Atendimento na sua região.
          </h2>
          {hasRegionalInfo ? (
            <div className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed">
              {base ? (
                <p className="flex items-center gap-2 font-semibold text-abyss">
                  <MapPin size={18} className="text-brand" aria-hidden="true" />
                  {base}
                </p>
              ) : null}
              {company.coverageDescription ? <p>{company.coverageDescription}</p> : null}
              {company.serviceAreas.length ? (
                <ul className="flex flex-wrap gap-2" aria-label="Cidades atendidas">
                  {company.serviceAreas.map((city) => (
                    <li key={city} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.9375rem] text-abyss">
                      {city}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : (
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed">
              Informe a cidade da sua piscina pelo WhatsApp e confirmamos se o atendimento está disponível na sua região.
            </p>
          )}
          {hasMap ? (
            <WhatsAppButton message={whatsappMessages.serviceArea} section="regiao" size="lg" className="mt-8">
              Consultar atendimento na minha cidade
            </WhatsAppButton>
          ) : null}
        </div>

        {hasMap ? (
          <div className="overflow-hidden rounded-3xl border border-line bg-white">
            <iframe
              src={company.mapEmbedUrl}
              title={`Mapa da região de atendimento da ${company.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/3] w-full border-0"
            />
          </div>
        ) : (
          <WhatsAppButton message={whatsappMessages.serviceArea} section="regiao" size="lg" className="w-full sm:w-auto">
            Consultar atendimento na minha cidade
          </WhatsAppButton>
        )}
      </Container>
    </section>
  );
}
