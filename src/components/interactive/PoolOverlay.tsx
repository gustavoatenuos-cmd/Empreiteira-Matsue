import type { PoolPointId } from "@/types";
import { FEATURES, HOTSPOTS, PIPES, VIEWBOX, iso, line, planeCircle } from "./poolGeometry";
import { crack, farWall, shellSection, sk } from "./poolPaths";

/* Realce de cada ponto, desenhado sobre a cena estática. */
function Highlight({ id }: { id: PoolPointId }) {
  const glow = { filter: "url(#pool-glow)" };
  switch (id) {
    case "tubulacoes":
      return (
        <g style={glow}>
          {[PIPES.suction, PIPES.returnLine, PIPES.aboveDeck, PIPES.returnAbove].map((p, i) => (
            <path key={i} d={line(p)} fill="none" stroke="#00C8E8" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
          ))}
        </g>
      );
    case "retorno":
      return (
        <g style={glow} fill="none" stroke="#00C8E8" strokeWidth="2.5">
          {FEATURES.returns.map((p, i) => (
            <path key={i} d={planeCircle(p, 0.3, "y")} />
          ))}
          <path d={planeCircle(FEATURES.sectionReturn, 0.24, "y")} />
        </g>
      );
    case "ralo":
      return <path d={planeCircle(FEATURES.drain, 0.55, "z")} fill="rgba(0,200,232,0.18)" stroke="#00C8E8" strokeWidth="2.5" style={glow} />;
    case "iluminacao":
      return <path d={planeCircle(FEATURES.light, 0.45, "y")} fill="rgba(0,200,232,0.15)" stroke="#00C8E8" strokeWidth="2.5" style={glow} />;
    case "estrutura":
      return (
        <g style={glow} fill="none" stroke="#00C8E8" strokeWidth="2.5" strokeLinejoin="round">
          <path d={shellSection} fillRule="evenodd" fill="rgba(0,200,232,0.22)" />
          <path d={farWall} strokeOpacity="0.7" />
          <path d={crack} strokeWidth="3" />
        </g>
      );
    case "skimmer":
      return (
        <g style={glow} fill="rgba(0,200,232,0.15)" stroke="#00C8E8" strokeWidth="2.5">
          <path d={planeCircle([6.9, 0, -0.16], 0.55, "y")} />
          <path d={planeCircle(sk.lid, 0.4, "z")} />
        </g>
      );
  }
}

/** Camada interativa: realce + linha de conexão + etiqueta do ponto selecionado. */
export function PoolOverlay({ selected, selectedTitle }: { selected: PoolPointId; selectedTitle: string }) {
  const anchor = iso(HOTSPOTS[selected]!);
  const labelY = VIEWBOX.y + 30;
  const labelW = selectedTitle.length * 7.6 + 30;
  const labelX = Math.min(Math.max(anchor[0] - labelW / 2, VIEWBOX.x + 8), VIEWBOX.x + VIEWBOX.w - labelW - 8);

  return (
    <svg
      viewBox={`${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.w} ${VIEWBOX.h}`}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <filter id="pool-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <Highlight id={selected} />
      {/* Linha de conexão + etiqueta */}
      {(
        <g>
          <path
            d={`M${anchor[0]} ${anchor[1] - 18} V${labelY + 20}`}
            stroke="#0066CC"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            fill="none"
          />
          <circle cx={anchor[0]} cy={labelY + 20} r="2.5" fill="#0066CC" />
          <rect x={labelX} y={labelY - 16} width={labelW} height="32" rx="9" fill="#06192D" />
          <text
            x={labelX + labelW / 2}
            y={labelY + 5}
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-manrope), system-ui, sans-serif"
          >
            {selectedTitle}
          </text>
        </g>
      )}
    </svg>
  );
}
