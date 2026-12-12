"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { sectionIds } from "@/config/navigation";
import { track } from "@/lib/analytics";
import { whatsappMessages } from "@/lib/whatsapp";
import type { FaqItem } from "@/types";

export function FAQ({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  const toggle = (item: FaqItem) => {
    const willOpen = open !== item.id;
    setOpen(willOpen ? item.id : null);
    if (willOpen) track("faq_open", { section: "duvidas", button: item.id, question: item.question });
  };

  return (
    <section id={sectionIds.duvidas} aria-labelledby="duvidas-titulo" className="bg-white py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <p className="eyebrow">Dúvidas</p>
          <h2 id="duvidas-titulo" className="mt-4 text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
            Perguntas frequentes
          </h2>
          <p className="mt-5 leading-relaxed">Não encontrou sua dúvida? Pergunte diretamente a um especialista.</p>
          <WhatsAppButton message={whatsappMessages.faq} section="duvidas" variant="outline-dark" className="mt-6">
            Tirar uma dúvida
          </WhatsAppButton>
        </div>

        <ul className="border-t border-line">
          {items.map((item) => {
            const isOpen = open === item.id;
            const buttonId = `${baseId}-${item.id}-q`;
            const panelId = `${baseId}-${item.id}-a`;
            return (
              <li key={item.id} className="border-b border-line">
                <h3 className="m-0 font-sans">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item)}
                    className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-display text-[1.0625rem] font-bold tracking-[-0.01em] text-abyss sm:text-[1.1875rem]"
                  >
                    {item.question}
                    <span
                      aria-hidden="true"
                      className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ${
                        isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-abyss/15 text-abyss"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  inert={!isOpen}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-2xl space-y-3 pr-12 pb-6 leading-relaxed">
                      {item.answer.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
