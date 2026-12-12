import { Icon } from "@/components/ui/icons";

export function TopBar() {
  return (
    <div className="relative z-50 border-b border-white/[0.07] bg-abyss text-white/80">
      <p className="mx-auto flex min-h-9 max-w-[1280px] items-center justify-center gap-2 px-4 py-1.5 text-center text-[0.75rem] leading-snug sm:text-[0.8125rem]">
        <Icon name="shield" size={15} className="shrink-0 text-cyan" />
        <span>
          Você <strong className="font-semibold text-cyan">só</strong> paga se encontrarmos o vazamento.
        </span>
      </p>
    </div>
  );
}
