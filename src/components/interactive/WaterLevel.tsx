import { formatNumber } from "@/lib/format";

type Props = {
  /** Queda do nível em 30 dias (cm). null = sem cálculo. */
  monthlyDropCm: number | null;
};

const TOP = 46; // borda da piscina
const LEVEL = 58; // nível inicial da água
const FLOOR = 176;
const MAX_DROP_PX = 92;

/** Corte lateral ilustrativo: o nível da água desce conforme a perda informada. */
export function WaterLevel({ monthlyDropCm }: Props) {
  const drop = monthlyDropCm && Number.isFinite(monthlyDropCm) ? Math.min(monthlyDropCm, 100) / 100 : 0;
  const offset = drop * MAX_DROP_PX;
  const label =
    monthlyDropCm && Number.isFinite(monthlyDropCm)
      ? `−${formatNumber(monthlyDropCm, 1)} cm em 30 dias`
      : "Nível atual";

  return (
    <figure className="m-0">
      <svg viewBox="0 0 360 200" className="h-auto w-full" role="img" aria-label={`Representação ilustrativa do nível da água: ${label}, sem reposição.`}>
        <defs>
          <clipPath id="wl-inside">
            <path d={`M34 ${TOP} V${FLOOR - 14} Q34 ${FLOOR} 48 ${FLOOR} H312 Q326 ${FLOOR} 326 ${FLOOR - 14} V${TOP} Z`} />
          </clipPath>
          <linearGradient id="wl-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3FD3F0" />
            <stop offset="0.45" stopColor="#0A8FD0" />
            <stop offset="1" stopColor="#0B4F96" />
          </linearGradient>
          <pattern id="wl-tiles" width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M14 0H0V14" fill="none" stroke="#C9DDEB" strokeWidth="0.8" />
          </pattern>
        </defs>

        {/* Solo e deck */}
        <rect x="0" y={TOP - 6} width="360" height="160" fill="#E8EEF3" />
        <rect x="0" y={TOP - 8} width="360" height="4" rx="2" fill="#CFDAE3" />

        {/* Interior revestido */}
        <g clipPath="url(#wl-inside)">
          <rect x="30" y={TOP} width="300" height={FLOOR - TOP} fill="#F3F8FB" />
          <rect x="30" y={TOP} width="300" height={FLOOR - TOP} fill="url(#wl-tiles)" />

          {/* Água (desce com transform) */}
          <g style={{ transform: `translateY(${offset}px)`, transition: "transform 700ms cubic-bezier(0.22,0.61,0.36,1)" }}>
            <rect x="30" y={LEVEL} width="300" height={FLOOR - LEVEL + 4} fill="url(#wl-water)" opacity="0.92" />
            <g className="animate-wave">
              <path
                d={`M0 ${LEVEL} q15 -4 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V${LEVEL + 8} H0 Z`}
                fill="#7FE6F7"
                opacity="0.55"
              />
            </g>
          </g>
        </g>

        {/* Paredes */}
        <path
          d={`M34 ${TOP} V${FLOOR - 14} Q34 ${FLOOR} 48 ${FLOOR} H312 Q326 ${FLOOR} 326 ${FLOOR - 14} V${TOP}`}
          fill="none"
          stroke="#9FB4C6"
          strokeWidth="2"
        />

        {/* Nível inicial */}
        <line x1="22" x2="338" y1={LEVEL} y2={LEVEL} stroke="#06192D" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="4 4" />
        <text x="40" y={LEVEL - 4} fontSize="9.5" fill="#526477" fontFamily="var(--font-inter), sans-serif">
          Nível inicial
        </text>

        {/* Cota da queda */}
        {offset > 2 ? (
          <g style={{ transition: "opacity 400ms" }}>
            <line x1="300" x2="300" y1={LEVEL + 3} y2={LEVEL + offset - 3} stroke="#0066CC" strokeWidth="1.4" />
            <path d={`M296 ${LEVEL + 7} L300 ${LEVEL + 2} L304 ${LEVEL + 7}`} fill="none" stroke="#0066CC" strokeWidth="1.4" />
            <path d={`M296 ${LEVEL + offset - 7} L300 ${LEVEL + offset - 2} L304 ${LEVEL + offset - 7}`} fill="none" stroke="#0066CC" strokeWidth="1.4" />
          </g>
        ) : null}
        <text
          x="292"
          y={Math.min(LEVEL + offset / 2 + 4, FLOOR - 8)}
          fontSize="11"
          fontWeight="700"
          textAnchor="end"
          fill="#06192D"
          fontFamily="var(--font-manrope), sans-serif"
          style={{ transition: "all 700ms" }}
        >
          {label}
        </text>
      </svg>
      <figcaption className="mt-1 text-[0.75rem] text-slate">Ilustração sem escala: queda acumulada sem reposição de água.</figcaption>
    </figure>
  );
}
