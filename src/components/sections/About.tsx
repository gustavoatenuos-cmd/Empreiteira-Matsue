import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ShieldDrop } from "@/components/ui/icons";
import { company, media } from "@/config/company";
import { sectionIds } from "@/config/navigation";
import { getPublicImage } from "@/lib/assets";
import { formatNumber } from "@/lib/format";

/** Indicadores exibidos apenas quando preenchidos e comprovados em src/config/company.ts. */
function indicators() {
  const list: { value: string; label: string }[] = [];
  if (company.experienceYears && company.experienceYears > 0) {
    list.push({ value: `${company.experienceYears}`, label: company.experienceYears === 1 ? "ano de experiência" : "anos de experiência" });
  }
  if (company.completedServices && company.completedServices > 0) {
    list.push({ value: formatNumber(company.completedServices, 0), label: "piscinas atendidas" });
  }
  if (company.serviceAreas.length > 0) {
    list.push({ value: `${company.serviceAreas.length}`, label: company.serviceAreas.length === 1 ? "cidade atendida" : "cidades atendidas" });
  }
  if (company.googleRating && company.googleRating > 0) {
    list.push({
      value: formatNumber(company.googleRating, 1),
      label: company.googleReviewCount ? `no Google (${formatNumber(company.googleReviewCount, 0)} avaliações)` : "de avaliação no Google",
    });
  }
  return list;
}

export function About() {
  const photo = getPublicImage(media.aboutImage);
  const stats = indicators();

  return (
    <section id={sectionIds.sobre} aria-labelledby="sobre-titulo" className="bg-white py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          {photo ? (
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-mist sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src={photo.src} alt={media.aboutImageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          ) : (
            <div className="on-dark relative flex aspect-[5/4] flex-col justify-between overflow-hidden rounded-3xl bg-abyss p-8 text-white sm:p-10 lg:aspect-[4/5]">
              <div className="water-caustics pointer-events-none absolute inset-0 bg-[size:380px_380px] opacity-[0.12]" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-24 -bottom-24 size-[420px] rounded-full border border-cyan/15" aria-hidden="true" />
              <div className="pointer-events-none absolute -right-8 -bottom-8 size-[260px] rounded-full border border-cyan/20" aria-hidden="true" />
              <ShieldDrop size={64} gid="about-shield" className="relative" />
              <div className="relative">
                <p className="font-display text-[clamp(1.75rem,2.4vw+1rem,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">
                  Foco exclusivo em encontrar vazamentos.
                </p>
                <p className="mt-4 max-w-sm text-white/70">
                  Não construímos nem vendemos piscinas. Nosso trabalho é descobrir de onde a água está saindo.
                </p>
              </div>
            </div>
          )}
        </div>

        <div>
          <p className="eyebrow">Sobre nós</p>
          <h2 id="sobre-titulo" className="mt-4 text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
            Conheça a Empreiteira Matsue.
          </h2>
          <p className="mt-6 text-[1.0625rem] leading-relaxed">
            A Empreiteira Matsue é especializada na identificação de vazamentos em piscinas. Nosso compromisso é ajudar proprietários a descobrir a
            origem da perda de água com transparência e atendimento especializado.
          </p>
          {photo ? (
            <p className="mt-4 text-[1.0625rem] leading-relaxed">
              Não construímos nem vendemos piscinas: nosso trabalho é descobrir de onde a água está saindo.
            </p>
          ) : null}

          {stats.length > 0 ? (
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-[2.25rem] leading-none font-extrabold tracking-[-0.03em] text-abyss tabular-nums">
                      {s.value}
                    </span>
                    <span className="mt-2 block text-[0.9375rem]">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
