/**
 * Coupe d'une maison du Nord (brique, toiture deux pans, cave) montrant
 * les quatre zones d'isolation par l'intérieur, avec un détail de chaque
 * composition. Dessin original en SVG.
 */
import { useId } from "react";
import { Badge, DiagramFrame, mat, type LegendItem } from "./diagram-kit";

export const itiLegend: LegendItem[] = [
  {
    n: 1,
    title: "Combles perdus",
    text: "Isolant en vrac soufflé sur le plancher du grenier, en couche continue et régulière, avec des repères d'épaisseur.",
  },
  {
    n: 2,
    title: "Toiture et rampants",
    text: "Pour des combles aménagés : isolant entre et sous les chevrons, puis membrane pare-vapeur et plaques de plâtre.",
  },
  {
    n: 3,
    title: "Murs",
    text: "Doublage côté intérieur : isolant, ossature métallique, pare-vapeur et plaque de plâtre, prête à peindre.",
  },
  {
    n: 4,
    title: "Plancher bas",
    text: "Panneaux isolants fixés en sous-face du plancher, depuis la cave, le vide sanitaire ou le garage.",
  },
];

const T = 11; // taille du texte des détails

function Inset({ x, y, n, title, children }: { x: number; y: number; n: number; title: string; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="215" height="215" rx="18" fill="#fff" stroke={mat.concrete} />
      <Badge x={22} y={24} n={n} />
      <text x={40} y={28} fontSize={13} fontWeight={600} fill={mat.ink}>
        {title}
      </text>
      <g transform="translate(0 44)">{children}</g>
    </g>
  );
}

function Label({ x, y, tx, ty = y, children }: { x: number; y: number; tx: number; ty?: number; children: React.ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={y} r={2} fill={mat.ink} />
      <path d={`M${x} ${y} L${tx - 12} ${ty} H${tx - 4}`} fill="none" stroke={mat.ink} strokeWidth={0.7} />
      <text x={tx} y={ty + 3.5} fontSize={T} fill={mat.ink}>
        {children}
      </text>
    </g>
  );
}

export function ItiHouseDiagram({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const id = (s: string) => `${s}-${uid}`;

  // Géométrie de la maison
  const L = 40;
  const R = 480;
  const W = 22; // épaisseur des murs
  const ground = 470;
  const cellarBottom = 560;
  const floor1 = 330;
  const eaves = 230;
  const ridge = { x: (L + R) / 2, y: 60 };
  const atticCeil = 140;
  const slope = (ridge.y - eaves) / (ridge.x - L); // pente du pan gauche (négative)
  const yAtLeft = (x: number) => eaves + slope * (x - L);
  const xAtLeft = (y: number) => L + (y - eaves) / slope;
  const xAtRight = (y: number) => R - (y - eaves) / slope;

  const roofOuter = `${L - 30},${eaves + 30 * -slope} ${ridge.x},${ridge.y - 22} ${R + 30},${eaves + 30 * -slope}`;

  return (
    <DiagramFrame className={className} legend={itiLegend} legendColumns={2} layout="stack">
      <p className="mb-3 text-xs text-graphite sm:hidden">Faites glisser le schéma pour voir les détails →</p>
      <svg viewBox="0 0 1000 600" className="h-auto w-full min-w-[760px]" role="img" aria-labelledby={id("t")}>
        <title id={id("t")}>
          Coupe d&apos;une maison : isolation des combles perdus, des rampants, des murs et du plancher bas
        </title>
        <defs>
          <pattern id={id("brick")} width="18" height="10" patternUnits="userSpaceOnUse">
            <rect width="18" height="10" fill={mat.brick} />
            <path d="M0 0 H18 M0 5 H18 M9 0 V5 M0 5 V10 M18 5 V10" stroke={mat.mortar} strokeWidth="0.9" />
          </pattern>
          <pattern id={id("wool")} width="14" height="10" patternUnits="userSpaceOnUse">
            <rect width="14" height="10" fill={mat.insulant} />
            <path d="M0 5 q 3.5 -5 7 0 t 7 0" fill="none" stroke={mat.insulantDark} strokeWidth="0.9" />
          </pattern>
          <pattern id={id("loose")} width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill={mat.insulant} />
            <circle cx="3" cy="3" r="1.3" fill={mat.insulantDark} />
            <circle cx="9" cy="6" r="1.1" fill={mat.insulantDark} />
            <circle cx="4" cy="10" r="1" fill={mat.insulantDark} />
          </pattern>
          <pattern id={id("tiles")} width="16" height="8" patternUnits="userSpaceOnUse">
            <rect width="16" height="8" fill="#8f3f2a" />
            <path d="M0 7.5 H16 M8 0 V7.5" stroke="#6f2f1f" strokeWidth="0.8" />
          </pattern>
          <pattern id={id("earth")} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="10" fill="#e6ddcf" />
            <line x1="0" y1="0" x2="0" y2="10" stroke="#c9bba5" strokeWidth="1.5" />
          </pattern>
          <clipPath id={id("attic")}>
            <polygon points={`${xAtLeft(atticCeil)},${atticCeil} ${ridge.x},${ridge.y} ${xAtRight(atticCeil)},${atticCeil}`} />
          </clipPath>
        </defs>

        {/* ===== Maison en coupe ===== */}
        {/* Terre */}
        <rect x={0} y={ground} width={520} height={cellarBottom - ground + 30} fill={`url(#${id("earth")})`} />
        <rect x={L} y={ground} width={R - L} height={cellarBottom - ground} fill="#f1ece4" />
        <text x={L + 40} y={cellarBottom - 14} fontSize={12} fill={mat.line}>
          Cave
        </text>

        {/* Intérieur chauffé */}
        <rect x={L + W} y={eaves} width={R - L - 2 * W} height={ground - eaves} fill="#fbf3e6" />
        <polygon
          points={`${L + W},${eaves} ${xAtLeft(atticCeil)},${atticCeil} ${xAtRight(atticCeil)},${atticCeil} ${R - W},${eaves}`}
          fill="#fbf3e6"
        />
        <text x={ridge.x} y={ground - 50} fontSize={12} fill={mat.line} textAnchor="middle">
          Rez-de-chaussée
        </text>
        <text x={ridge.x} y={floor1 - 40} fontSize={12} fill={mat.line} textAnchor="middle">
          Étage
        </text>
        <text x={ridge.x} y={atticCeil + 50} fontSize={12} fill={mat.line} textAnchor="middle">
          Combles aménagés
        </text>

        {/* Murs en brique */}
        <rect x={L} y={eaves} width={W} height={cellarBottom - eaves} fill={`url(#${id("brick")})`} stroke={mat.ink} strokeWidth={0.8} />
        <rect x={R - W} y={eaves} width={W} height={cellarBottom - eaves} fill={`url(#${id("brick")})`} stroke={mat.ink} strokeWidth={0.8} />

        {/* 3 — doublage des murs (rez-de-chaussée + étage) */}
        {[L + W, R - W - 14].map((x) => (
          <g key={x}>
            <rect x={x} y={eaves + 4} width={14} height={ground - eaves - 4} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} strokeWidth={0.6} />
            <rect x={x === L + W ? x + 14 : x - 3} y={eaves + 4} width={3} height={ground - eaves - 4} fill={mat.plaster} stroke={mat.line} strokeWidth={0.5} />
          </g>
        ))}

        {/* Planchers */}
        <rect x={L + W} y={floor1} width={R - L - 2 * W} height={12} fill={mat.wood} stroke={mat.ink} strokeWidth={0.7} />
        <rect x={L} y={ground} width={R - L} height={14} fill={mat.concrete} stroke={mat.ink} strokeWidth={0.8} />
        {/* 4 — isolant sous le plancher bas, côté cave */}
        <rect x={L + W} y={ground + 14} width={R - L - 2 * W} height={16} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} strokeWidth={0.7} />
        {Array.from({ length: 9 }, (_, i) => L + W + 26 + i * 46).map((x) => (
          <line key={x} x1={x} y1={ground + 14} x2={x} y2={ground + 32} stroke={mat.metalDark} strokeWidth={1.5} />
        ))}

        {/* Plancher du grenier (plafond des combles aménagés) */}
        <rect x={xAtLeft(atticCeil)} y={atticCeil} width={xAtRight(atticCeil) - xAtLeft(atticCeil)} height={6} fill={mat.wood} stroke={mat.ink} strokeWidth={0.6} />
        {/* 1 — isolant soufflé sur le plancher du grenier */}
        <g clipPath={`url(#${id("attic")})`}>
          <path
            d={`M${xAtLeft(atticCeil)} ${atticCeil} L${xAtLeft(atticCeil)} ${atticCeil - 30} Q ${ridge.x - 40} ${atticCeil - 36} ${ridge.x} ${atticCeil - 30} T ${xAtRight(atticCeil)} ${atticCeil - 31} L ${xAtRight(atticCeil)} ${atticCeil} Z`}
            fill={`url(#${id("loose")})`}
            stroke={mat.insulantDark}
            strokeWidth={0.8}
          />
        </g>
        {/* repères d'épaisseur */}
        {[ridge.x - 30, ridge.x + 30].map((x) => (
          <g key={x}>
            <line x1={x} y1={atticCeil} x2={x} y2={atticCeil - 42} stroke={mat.ink} strokeWidth={1.2} />
            <rect x={x - 5} y={atticCeil - 46} width={10} height={6} fill={mat.orange} />
          </g>
        ))}

        {/* 2 — rampants isolés */}
        {(["l", "r"] as const).map((side) => {
          const x1 = side === "l" ? L + W : R - W;
          const x2 = side === "l" ? xAtLeft(atticCeil) : xAtRight(atticCeil);
          const off = 18;
          const dir = side === "l" ? 1 : -1;
          return (
            <polygon
              key={side}
              points={`${x1},${eaves} ${x2},${atticCeil} ${x2 + dir * off * 0.6},${atticCeil + off} ${x1 + dir * off * 0.6},${eaves + off}`}
              fill={`url(#${id("wool")})`}
              stroke={mat.insulantDark}
              strokeWidth={0.7}
            />
          );
        })}

        {/* Toiture */}
        <polyline points={roofOuter} fill="none" stroke="#6f2f1f" strokeWidth={16} strokeLinejoin="miter" />
        <polyline points={roofOuter} fill="none" stroke={`url(#${id("tiles")})`} strokeWidth={13} strokeLinejoin="miter" />
        <rect x={ridge.x + 60} y={yAtLeft(ridge.x - 60) - 46} width={26} height={60} fill={`url(#${id("brick")})`} stroke={mat.ink} strokeWidth={0.8} />

        {/* Pastilles */}
        <Leader2 a={[ridge.x + 14, atticCeil - 18]} b={[ridge.x + 14, 24]} />
        <Badge x={ridge.x + 14} y={24} n={1} />
        <Leader2 a={[xAtLeft(170) + 10, 176]} b={[20, 150]} />
        <Badge x={20} y={150} n={2} />
        <Leader2 a={[R - W - 7, 395]} b={[505, 395]} />
        <Badge x={505} y={395} n={3} />
        <Leader2 a={[R - 90, ground + 22]} b={[505, ground + 22]} />
        <Badge x={505} y={ground + 22} n={4} />

        {/* ===== Détails ===== */}
        <Inset x={540} y={20} n={1} title="Combles perdus">
          {/* plaque, pare-vapeur, solives, isolant soufflé */}
          <rect x={14} y={120} width={110} height={6} fill={mat.plaster} stroke={mat.line} strokeWidth={0.6} />
          <rect x={14} y={116} width={110} height={4} fill={mat.membrane} />
          <path d={`M14 116 V58 Q 45 50 70 56 T 124 54 V116 Z`} fill={`url(#${id("loose")})`} stroke={mat.insulantDark} strokeWidth={0.7} />
          {[26, 62, 98].map((x) => (
            <rect key={x} x={x} y={88} width={12} height={28} fill={mat.wood} stroke={mat.woodDark} strokeWidth={0.7} />
          ))}
          <line x1={112} y1={116} x2={112} y2={44} stroke={mat.ink} strokeWidth={1.2} />
          <rect x={108} y={40} width={8} height={5} fill={mat.orange} />
          <Label x={70} y={66} tx={136}>Isolant soufflé</Label>
          <Label x={112} y={44} tx={136}>Repère</Label>
          <Label x={32} y={100} tx={136}>Solives</Label>
          <Label x={92} y={118} tx={136} ty={130}>Pare-vapeur</Label>
          <Label x={70} y={124} tx={136} ty={148}>Plafond</Label>
        </Inset>

        <Inset x={770} y={20} n={2} title="Rampants">
          <g transform="translate(18 -8) scale(0.85) rotate(-20 90 80)">
            <rect x={-6} y={46} width={156} height={6} fill="#8f3f2a" />
            <rect x={-6} y={52} width={156} height={4} fill={mat.woodDark} />
            <rect x={-6} y={56} width={156} height={3} fill="#7a8c99" />
            <rect x={-6} y={59} width={156} height={34} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} strokeWidth={0.5} />
            {[14, 64, 114].map((x) => (
              <rect key={x} x={x} y={59} width={12} height={34} fill={mat.wood} stroke={mat.woodDark} strokeWidth={0.7} />
            ))}
            <rect x={-6} y={93} width={156} height={14} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} strokeWidth={0.5} />
            <rect x={-6} y={107} width={156} height={3} fill={mat.membrane} />
            <rect x={-6} y={110} width={156} height={5} fill={mat.plaster} stroke={mat.line} strokeWidth={0.5} />
          </g>
          <text x={16} y={6} fontSize={T} fill={mat.ink}>Tuiles, écran de sous-toiture</text>
          <text x={16} y={138} fontSize={T} fill={mat.ink}>Isolant entre et sous les chevrons,</text>
          <text x={16} y={152} fontSize={T} fill={mat.ink}>pare-vapeur, plaque de plâtre</text>
        </Inset>

        <Inset x={540} y={250} n={3} title="Murs (doublage)">
          {/* vue en plan */}
          <rect x={14} y={16} width={34} height={130} fill={`url(#${id("brick")})`} stroke={mat.ink} strokeWidth={0.6} />
          <rect x={48} y={16} width={30} height={130} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} strokeWidth={0.6} />
          {[40, 92].map((y) => (
            <path key={y} d={`M72 ${y} h12 v18 h-12`} fill="none" stroke={mat.metalDark} strokeWidth={2} />
          ))}
          <rect x={84} y={16} width={3} height={130} fill={mat.membrane} />
          <rect x={87} y={16} width={8} height={130} fill={mat.plaster} stroke={mat.line} strokeWidth={0.6} />
          <Label x={30} y={136} tx={110}>Mur existant</Label>
          <Label x={62} y={30} tx={110}>Isolant</Label>
          <Label x={84} y={58} tx={110}>Ossature</Label>
          <Label x={85} y={78} tx={110}>Pare-vapeur</Label>
          <Label x={91} y={110} tx={110}>Plaque de plâtre</Label>
          <text x={14} y={164} fontSize={10} fill={mat.line}>Vue de dessus</text>
        </Inset>

        <Inset x={770} y={250} n={4} title="Plancher bas">
          <rect x={10} y={30} width={150} height={26} fill={mat.concrete} stroke={mat.ink} strokeWidth={0.6} />
          <rect x={10} y={22} width={150} height={8} fill={mat.wood} stroke={mat.woodDark} strokeWidth={0.5} />
          <rect x={10} y={56} width={150} height={26} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} strokeWidth={0.6} />
          {[40, 90, 140].map((x) => (
            <g key={x}>
              <line x1={x} y1={50} x2={x} y2={84} stroke={mat.metalDark} strokeWidth={2} />
              <ellipse cx={x} cy={84} rx={7} ry={2.5} fill={mat.metal} stroke={mat.metalDark} />
            </g>
          ))}
          <text x={14} y={14} fontSize={T} fill={mat.ink}>Sol de la pièce</text>
          <text x={14} y={106} fontSize={T} fill={mat.ink}>Plancher existant</text>
          <text x={14} y={120} fontSize={T} fill={mat.ink}>Panneaux isolants fixés</text>
          <text x={14} y={133} fontSize={T} fill={mat.ink}>en sous-face, côté cave</text>
          <text x={14} y={160} fontSize={10} fill={mat.line}>Vue en coupe</text>
        </Inset>
      </svg>
    </DiagramFrame>
  );
}

function Leader2({ a, b }: { a: [number, number]; b: [number, number] }) {
  return (
    <g aria-hidden="true">
      <circle cx={a[0]} cy={a[1]} r={3} fill={mat.ink} />
      <path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke={mat.ink} strokeWidth={1} />
    </g>
  );
}
