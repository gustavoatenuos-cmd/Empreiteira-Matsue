import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { company } from "@/config/company";
import { sectionIds } from "@/config/navigation";
import { testimonials } from "@/data/testimonials";
import { formatDateBR } from "@/lib/format";

/** Avaliações reais do Google. A seção some automaticamente se a lista estiver vazia. */
export function Testimonials() {
  if (testimonials.length === 0) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <section aria-label="Avaliações (pendente)" className="bg-mist py-14">
        <Container>
          <div className="rounded-2xl border-2 border-dashed border-line bg-white p-8 text-center text-sm text-slate">
            <p className="font-display text-base font-bold text-abyss">Seção “Avaliações de clientes” oculta</p>
            <p className="mt-2">
              Cadastre avaliações reais do Google em <code>src/data/testimonials.ts</code>. Esta mensagem só aparece em desenvolvimento.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id={sectionIds.avaliacoes} aria-labelledby="avaliacoes-titulo" className="bg-mist py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Avaliações</p>
            <h2 id="avaliacoes-titulo" className="mt-4 text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
              A experiência de quem já contou com a Matsue.
            </h2>
          </div>
          {company.googleBusinessUrl ? (
            <a
              href={company.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-abyss/15 bg-white px-5 font-display font-bold text-abyss hover:border-brand/50 hover:text-brand"
            >
              Ver avaliações no Google
            </a>
          ) : null}
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.id} className="flex flex-col rounded-2xl bg-white p-6">
              <div className="flex gap-0.5" role="img" aria-label={`${t.rating} de 5 estrelas`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={16} className={i < t.rating ? "fill-[#F5B301] text-[#F5B301]" : "text-line"} aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-abyss">“{t.comment}”</blockquote>
              <p className="mt-5 text-[0.9375rem] font-semibold text-abyss">{t.name}</p>
              <p className="text-[0.8125rem] text-slate">
                Avaliação no {t.source} em {formatDateBR(t.date)}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
