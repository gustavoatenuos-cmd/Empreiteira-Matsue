import { PoolExplorer } from "@/components/interactive/PoolExplorer";
import { PoolScene } from "@/components/interactive/PoolScene";
import { Container } from "@/components/ui/Container";
import { sectionIds } from "@/config/navigation";

export function InteractivePool() {
  return (
    <section id={sectionIds.piscina} aria-labelledby="piscina-titulo" className="relative overflow-hidden bg-mist py-20 lg:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <p className="eyebrow">Piscina interativa</p>
            <h2 id="piscina-titulo" className="mt-4 max-w-xl text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
              Onde pode estar o vazamento da sua piscina?
            </h2>
          </div>
          <p className="max-w-md text-[1.0625rem] leading-relaxed lg:pb-1">
            Existem diferentes pontos que podem apresentar perda de água. Explore a piscina e conheça algumas das possíveis origens.
          </p>
        </div>
        <PoolExplorer scene={<PoolScene />} />
      </Container>
    </section>
  );
}
