import { Icon } from "@/components/ui/icons";
import type { IconName } from "@/types";

const items: { title: string; text: string; icon: IconName; highlight?: boolean }[] = [
  { title: "Especialistas em piscinas", text: "Atuação dedicada a vazamentos em piscinas.", icon: "pool" },
  { title: "Pagamento mediante resultado", text: "A detecção só é cobrada se o vazamento for encontrado.", icon: "shield", highlight: true },
  { title: "Identificação de vazamentos", text: "Investigação para apontar a origem da perda.", icon: "pin" },
  { title: "Atendimento pelo WhatsApp", text: "Conversa direta com um especialista.", icon: "chat" },
];

export function Benefits() {
  return (
    <section aria-label="Diferenciais da Matsue" className="relative border-b border-line bg-white">
      {/* Linha d'água: transição entre o hero e o conteúdo claro */}
      <svg className="absolute -top-px left-0 h-3 w-full text-abyss" viewBox="0 0 1440 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0h1440v4c-120 5-240 7-360 4S840 2 720 4 480 11 360 9 120 3 0 6z" fill="currentColor" />
      </svg>
      <ul className="mx-auto grid max-w-[1280px] grid-cols-2 lg:grid-cols-4 lg:px-10">
        {items.map((item, index) => (
          <li
            key={item.title}
            className={`flex flex-col gap-3.5 border-line px-5 py-7 sm:px-8 xl:flex-row xl:items-start xl:gap-4 lg:px-7 lg:py-9 ${
              index % 2 === 0 ? "border-r" : ""
            } ${index < 2 ? "border-b lg:border-b-0" : ""} lg:border-r ${index === 3 ? "lg:border-r-0" : ""} ${index === 0 ? "lg:pl-0" : ""}`}
          >
            <span
              className={`grid size-12 shrink-0 place-items-center rounded-2xl ${
                item.highlight ? "bg-brand text-white shadow-[0_10px_24px_-12px_rgba(0,102,204,0.8)]" : "bg-mist text-brand"
              }`}
            >
              <Icon name={item.icon} size={24} />
            </span>
            <div>
              <p className="font-display text-[1rem] leading-snug font-bold tracking-[-0.01em] text-abyss sm:text-[1.0625rem]">{item.title}</p>
              <p className="mt-1 text-[0.875rem] leading-relaxed text-slate sm:text-[0.9375rem]">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
