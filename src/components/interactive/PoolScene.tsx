import { FEATURES, PIPES, VIEWBOX, WATER_Z, iso, line } from "./poolGeometry";
import {
  coping,
  crack,
  cutTopEdge,
  deck,
  drainPlate,
  drainSlats,
  farWall,
  fcx,
  fcy,
  filterBody,
  floorPieces,
  ftH,
  ftRx,
  ftRy,
  leftWall,
  lightLens,
  lightRing,
  pumpFront,
  pumpRight,
  pumpTop,
  returnShapes,
  rightFace,
  sectionNozzle,
  shellSection,
  skimmerBox,
  skimmerLid,
  skimmerMouth,
  soilSection,
  strata,
  strataRight,
  tileLines,
  waterSection,
  waterSectionTop,
  waterSurface,
  waterlineFar,
  waterlineLeft,
  blockShadow,
} from "./poolPaths";

/**
 * Piscina residencial em corte isométrico (SVG estático, renderizado no servidor).
 * Os realces e a etiqueta do ponto selecionado ficam em uma camada separada (PoolOverlay).
 */
export function PoolScene() {
  return (
    <svg
      viewBox={`${VIEWBOX.x} ${VIEWBOX.y} ${VIEWBOX.w} ${VIEWBOX.h}`}
      className="h-auto w-full select-none"
      role="img"
      aria-label="Ilustração em corte de uma piscina residencial com tubulações, retornos, ralo de fundo, iluminação, estrutura e skimmer"
    >
      <defs>
        <linearGradient id="pool-water-surface" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#21C3EC" stopOpacity="0.42" />
          <stop offset="1" stopColor="#0A6FC0" stopOpacity="0.52" />
        </linearGradient>
        <linearGradient id="pool-water-section" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2FC6EE" stopOpacity="0.62" />
          <stop offset="1" stopColor="#0A4F9A" stopOpacity="0.82" />
        </linearGradient>
        <radialGradient id="pool-light-glow">
          <stop offset="0" stopColor="#E9FDFF" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#7FE9FA" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7FE9FA" stopOpacity="0" />
        </radialGradient>
        <pattern id="pool-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#7D93A6" strokeWidth="1.1" />
        </pattern>
        <pattern id="pool-soil" width="26" height="22" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="5" r="1" fill="#A9BAC8" />
          <circle cx="17" cy="9" r="0.9" fill="#A9BAC8" />
          <circle cx="10" cy="17" r="1.1" fill="#A9BAC8" />
          <circle cx="23" cy="19" r="0.7" fill="#A9BAC8" />
        </pattern>
      </defs>

      <path d={blockShadow} fill="#06192D" opacity="0.08" />

      {/* Lateral do terreno */}
      <path d={rightFace} fill="#B3C3D0" />
      <path d={rightFace} fill="url(#pool-soil)" opacity="0.6" />

      {/* Interior da piscina */}
      <path d={farWall} fill="#D3F0F8" />
      <path d={leftWall} fill="#BDE6F3" />
      {floorPieces.map((p, i) => (
        <path key={i} d={p} fill={i === 1 ? "#A3D9EC" : "#ADDFEF"} />
      ))}
      <g stroke="#8FC8DE" strokeWidth="0.7" fill="none" opacity="0.9">
        {tileLines.map((l, i) => (
          <path key={i} d={l} />
        ))}
      </g>

      {/* Fixações */}
      <path d={crack} fill="none" stroke="#5E7487" strokeWidth="1.4" strokeLinejoin="round" />
      {returnShapes.map((r, i) => (
        <g key={i}>
          <path d={r.outer} fill="#EEF4F8" stroke="#7F95A7" strokeWidth="1" />
          <path d={r.inner} fill="#41566A" />
        </g>
      ))}
      <path d={lightRing} fill="#EEF4F8" stroke="#7F95A7" strokeWidth="1" />
      <path d={lightLens} fill="#F2FEFF" />
      <path d={skimmerMouth} fill="#3C5368" stroke="#7F95A7" strokeWidth="1" />
      <path d={drainPlate} fill="#E7EEF3" stroke="#7F95A7" strokeWidth="1" />
      <g stroke="#41566A" strokeWidth="1.6" strokeLinecap="round">
        {drainSlats.map((s, i) => (
          <path key={i} d={s} />
        ))}
      </g>

      {/* Luz subaquática */}
      {(() => {
        const [lx, ly] = iso(FEATURES.light);
        return <ellipse cx={lx + 30} cy={ly + 34} rx="120" ry="74" fill="url(#pool-light-glow)" style={{ mixBlendMode: "screen" }} />;
      })()}

      {/* Superfície da água */}
      <path d={waterSurface} fill="url(#pool-water-surface)" />
      <path d={waterlineFar} stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.2" />
      <path d={waterlineLeft} stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.2" />
      {[
        [1.2, 0.6],
        [3.0, 1.3],
        [5.2, 0.5],
        [6.6, 1.5],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={line([
            [x!, y!, WATER_Z],
            [x! + 0.5, y! + 0.12, WATER_Z],
            [x! + 1.0, y!, WATER_Z],
          ])}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      ))}

      {/* Deck e borda */}
      <path d={deck} fill="#E4EBF1" fillRule="evenodd" />
      <path d={coping} fill="#F9FBFD" fillRule="evenodd" stroke="#C7D4DF" strokeWidth="0.8" />
      <path d={skimmerBox} fill="#DCE5EC" />
      <path d={skimmerLid} fill="#F4F7FA" stroke="#8EA3B5" strokeWidth="1" />

      {/* Corte do terreno */}
      <path d={soilSection} fill="#C9D6E0" fillRule="evenodd" />
      <path d={soilSection} fill="url(#pool-soil)" fillRule="evenodd" />
      <g stroke="#B2C2CF" strokeWidth="1" strokeDasharray="2 5" fill="none">
        {[...strata, ...strataRight].map((s, i) => (
          <path key={i} d={s} />
        ))}
      </g>
      <path d={shellSection} fill="#A5B6C5" fillRule="evenodd" />
      <path d={shellSection} fill="url(#pool-hatch)" fillRule="evenodd" opacity="0.55" />
      <path d={waterSection} fill="url(#pool-water-section)" />
      <path d={waterSectionTop} stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.4" />
      <path d={cutTopEdge} stroke="#FFFFFF" strokeWidth="2" />

      {/* Tubulações enterradas */}
      {[PIPES.suction, PIPES.returnLine].map((p, i) => (
        <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={line(p)} stroke="#6F8599" strokeWidth="9" />
          <path d={line(p)} stroke="#EEF4F8" strokeWidth="6" />
        </g>
      ))}
      <path d={sectionNozzle} stroke="#41566A" strokeWidth="5" strokeLinecap="round" />

      {/* Equipamentos */}
      <path d={filterBody} fill="#D7E2EB" stroke="#8EA3B5" strokeWidth="1" />
      <ellipse cx={fcx} cy={fcy - ftH} rx={ftRx} ry={ftRy} fill="#EFF4F8" stroke="#8EA3B5" strokeWidth="1" />
      <ellipse cx={fcx} cy={fcy - ftH} rx={ftRx * 0.35} ry={ftRy * 0.35} fill="#B9C9D6" />
      {[PIPES.aboveDeck, PIPES.returnAbove].map((p, i) => (
        <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={line(p)} stroke="#6F8599" strokeWidth="8" />
          <path d={line(p)} stroke="#EEF4F8" strokeWidth="5" />
        </g>
      ))}
      <path d={pumpRight} fill="#5F7A92" />
      <path d={pumpFront} fill="#6E8AA3" />
      <path d={pumpTop} fill="#8EA6BB" />

    </svg>
  );
}
