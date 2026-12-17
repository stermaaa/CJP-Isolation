/**
 * Coupe verticale d'une fenêtre posée dans un mur en brique, avec doublage
 * isolé côté intérieur. Montre les éléments qui font une pose étanche.
 * Dessin original en SVG.
 */
import { useId } from "react";
import { Badge, DiagramFrame, HeatArrow, mat, type LegendItem } from "./diagram-kit";

export const windowLegend: LegendItem[] = [
  { n: 1, title: "Dormant", text: "Le cadre fixe, ancré dans la maçonnerie par vis ou pattes de fixation." },
  { n: 2, title: "Ouvrant", text: "La partie mobile, avec ses joints périphériques contre l'air et l'eau." },
  { n: 3, title: "Double vitrage", text: "Deux verres séparés par une lame de gaz ou d'air et un intercalaire." },
  { n: 4, title: "Calfeutrement", text: "Mousse ou bande de joint entre le dormant et le mur, puis mastic : pas de passage d'air." },
  { n: 5, title: "Appui et bavette", text: "Pente vers l'extérieur et goutte d'eau pour évacuer la pluie." },
  { n: 6, title: "Retour d'isolant", text: "Le doublage intérieur rejoint le dormant pour éviter un pont thermique autour de la fenêtre." },
];

export function WindowSectionDiagram({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const id = (s: string) => `${s}-${uid}`;

  const wx0 = 150; // face extérieure du mur
  const wx1 = 300; // face intérieure de la brique
  const dx1 = 336; // face intérieure du doublage
  const top = 40;
  const openTop = 180;
  const openBot = 400;
  const bottom = 530;
  const fx0 = 236; // dormant
  const fx1 = 300;

  const callouts: { n: number; a: [number, number]; y: number }[] = [
    { n: 6, a: [dx1 - 14, openTop - 24], y: 90 },
    { n: 4, a: [fx0 + 20, openTop - 2], y: 145 },
    { n: 1, a: [fx1 - 8, openTop + 14], y: 200 },
    { n: 2, a: [fx1 - 10, openTop + 40], y: 250 },
    { n: 3, a: [287, 300], y: 330 },
    { n: 5, a: [wx0 - 10, openBot + 13], y: 480 },
  ];

  return (
    <DiagramFrame className={className} legend={windowLegend}>
      <svg viewBox="0 0 560 560" className="h-auto w-full" role="img" aria-labelledby={id("t")}>
        <title id={id("t")}>Coupe verticale d&apos;une fenêtre posée dans un mur isolé par l&apos;intérieur</title>
        <defs>
          <pattern id={id("brick")} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="10" fill={mat.brick} />
            <line x1="0" y1="0" x2="0" y2="10" stroke={mat.brickDark} strokeWidth="1.6" />
          </pattern>
          <pattern id={id("wool")} width="12" height="10" patternUnits="userSpaceOnUse">
            <rect width="12" height="10" fill={mat.insulant} />
            <path d="M0 5 q 3 -5 6 0 t 6 0" fill="none" stroke={mat.insulantDark} strokeWidth="0.8" />
          </pattern>
        </defs>

        <text x={40} y={30} fontSize={13} fill={mat.line}>
          Extérieur
        </text>
        <text x={dx1 + 20} y={30} fontSize={13} fill={mat.line}>
          Intérieur
        </text>
        <HeatArrow x={70} y={290} length={50} angle={0} color={mat.cold} />
        <text x={70} y={320} fontSize={11} fill={mat.line}>
          froid
        </text>

        {/* Linteau et allège en brique */}
        <rect x={wx0} y={top} width={wx1 - wx0} height={openTop - top} fill={`url(#${id("brick")})`} stroke={mat.ink} />
        <polygon
          points={`${wx0},${openBot + 18} ${fx0},${openBot + 6} ${wx1},${openBot + 6} ${wx1},${bottom} ${wx0},${bottom}`}
          fill={`url(#${id("brick")})`}
          stroke={mat.ink}
        />

        {/* Doublage intérieur avec retour en tableau */}
        {[
          [top, openTop - 40],
          [openBot + 40, bottom],
        ].map(([y0, y1]) => (
          <g key={y0}>
            <rect x={wx1} y={y0} width={dx1 - wx1 - 6} height={y1 - y0} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} />
            <rect x={dx1 - 6} y={y0} width={6} height={y1 - y0} fill={mat.plaster} stroke={mat.line} strokeWidth={0.7} />
          </g>
        ))}
        {/* retours */}
        <rect x={wx1} y={openTop - 40} width={dx1 - wx1} height={34} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} />
        <rect x={wx1} y={openTop - 6} width={dx1 - wx1} height={6} fill={mat.plaster} stroke={mat.line} strokeWidth={0.7} />
        <rect x={wx1} y={openBot + 6} width={dx1 - wx1} height={34} fill={`url(#${id("wool")})`} stroke={mat.insulantDark} />
        <rect x={wx1} y={openBot} width={dx1 - wx1} height={6} fill={mat.plaster} stroke={mat.line} strokeWidth={0.7} />

        {/* Calfeutrement (haut et bas) */}
        <rect x={fx0} y={openTop - 4} width={fx1 - fx0} height={8} fill={mat.orange} />
        <path d={`M${fx0} ${openTop} ${Array.from({ length: 8 }, (_, i) => `L${fx0 + 4 + i * 8} ${openTop + (i % 2 ? 3 : -3)}`).join(" ")}`} stroke={mat.orangeDeep} fill="none" />
        <rect x={fx0} y={openBot - 2} width={fx1 - fx0} height={8} fill={mat.orange} />

        {/* Dormant */}
        <rect x={fx0} y={openTop + 4} width={fx1 - fx0} height={22} rx={2} fill="#fafafa" stroke={mat.ink} />
        <rect x={fx0} y={openBot - 24} width={fx1 - fx0} height={22} rx={2} fill="#fafafa" stroke={mat.ink} />
        {/* Fixations */}
        {[openTop - 18, openBot + 2].map((y) => (
          <g key={y} stroke={mat.metalDark} strokeWidth={2}>
            <line x1={fx0 + 46} y1={y} x2={fx0 + 46} y2={y + 34} />
          </g>
        ))}

        {/* Ouvrant */}
        <rect x={fx0 + 10} y={openTop + 26} width={fx1 - fx0 - 16} height={26} rx={3} fill="#fff" stroke={mat.ink} />
        <rect x={fx0 + 10} y={openBot - 50} width={fx1 - fx0 - 16} height={26} rx={3} fill="#fff" stroke={mat.ink} />
        {/* Joints */}
        {[openTop + 26, openBot - 24].map((y) => (
          <rect key={y} x={fx1 - 16} y={y - 2} width={6} height={4} fill={mat.ink} />
        ))}

        {/* Double vitrage */}
        <rect x={262} y={openTop + 40} width={6} height={openBot - openTop - 80} fill={mat.glass} stroke={mat.cold} />
        <rect x={268} y={openTop + 40} width={16} height={openBot - openTop - 80} fill="#eaf3f6" />
        <rect x={284} y={openTop + 40} width={6} height={openBot - openTop - 80} fill={mat.glass} stroke={mat.cold} />
        <rect x={268} y={openTop + 40} width={16} height={8} fill={mat.metalDark} />
        <rect x={268} y={openBot - 48} width={16} height={8} fill={mat.metalDark} />

        {/* Bavette d'appui */}
        <path
          d={`M${fx0 + 4} ${openBot - 2} L${wx0 - 24} ${openBot + 14} L${wx0 - 24} ${openBot + 24}`}
          fill="none"
          stroke={mat.metalDark}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path d={`M${wx0 - 24} ${openBot + 30} q 0 6 0 10`} stroke={mat.cold} strokeWidth={2} strokeDasharray="2 3" />

        {/* Rappels */}
        {callouts.map(({ n, a, y }) => (
          <g key={n} aria-hidden="true">
            <circle cx={a[0]} cy={a[1]} r={3} fill={mat.ink} />
            <path d={`M${a[0]} ${a[1]} L${Math.max(a[0] + 40, 400)} ${y} H${490}`} fill="none" stroke={mat.ink} strokeWidth={1} />
            <Badge x={502} y={y} n={n} tone={n === 4 ? "orange" : "dark"} />
          </g>
        ))}
      </svg>
    </DiagramFrame>
  );
}
