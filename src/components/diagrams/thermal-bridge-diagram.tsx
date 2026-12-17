/**
 * Comparaison du traitement de la jonction mur / plancher :
 * isolation par l'intérieur (isolant interrompu par le plancher) et
 * isolation par l'extérieur (isolant continu). Dessin original en SVG.
 */
import { useId } from "react";
import { DiagramFrame, HeatArrow, mat } from "./diagram-kit";

function Panel({ kind, uid, x }: { kind: "iti" | "ite"; uid: string; x: number }) {
  const id = (s: string) => `${s}-${uid}`;
  const w0 = x + 110;
  const w1 = w0 + 60; // brique
  const slabY = 190;
  const ins = 34;
  return (
    <g>
      <text x={x + 150} y={30} fontSize={15} fontWeight={600} fill={mat.ink} textAnchor="middle">
        {kind === "iti" ? "Isolation par l'intérieur" : "Isolation par l'extérieur"}
      </text>
      <text x={x + 30} y={60} fontSize={11} fill={mat.line}>
        Intérieur
      </text>
      <text x={x + 270} y={60} fontSize={11} fill={mat.line} textAnchor="end">
        Extérieur
      </text>
      {/* mur : intérieur à gauche, extérieur à droite */}
      <rect x={w0} y={70} width={60} height={260} fill={`url(#${id("b")})`} stroke={mat.ink} />
      {/* plancher intermédiaire */}
      <rect x={x + 10} y={slabY} width={w1 - x - 10} height={24} fill={mat.concrete} stroke={mat.ink} />

      {kind === "iti" ? (
        <g>
          <rect x={w0 - ins} y={70} width={ins} height={slabY - 70} fill={`url(#${id("w")})`} stroke={mat.insulantDark} />
          <rect x={w0 - ins} y={slabY + 24} width={ins} height={330 - slabY - 24} fill={`url(#${id("w")})`} stroke={mat.insulantDark} />
          <HeatArrow x={x + 40} y={slabY + 12} length={w1 - x + 10} color={mat.heat} width={3} />
          <circle cx={w1 - 6} cy={slabY + 12} r={26} fill="none" stroke={mat.heat} strokeWidth={1.5} strokeDasharray="4 3" />
          <text x={x + 150} y={360} fontSize={12} fill={mat.ink} textAnchor="middle">
            Le plancher coupe l&apos;isolant : pont thermique
          </text>
        </g>
      ) : (
        <g>
          <rect x={w1} y={70} width={ins} height={260} fill={`url(#${id("w")})`} stroke={mat.insulantDark} />
          <rect x={w1 + ins} y={70} width={5} height={260} fill={mat.orange} />
          <HeatArrow x={x + 40} y={slabY + 12} length={w1 - x - 44} color={mat.heat} width={3} />
          <text x={x + 150} y={360} fontSize={12} fill={mat.ink} textAnchor="middle">
            L&apos;isolant enveloppe le mur sans interruption
          </text>
        </g>
      )}
      <HeatArrow x={x + 40} y={120} length={56} color={mat.heat} />
      <HeatArrow x={x + 40} y={270} length={56} color={mat.heat} />
    </g>
  );
}

export function ThermalBridgeDiagram({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const id = (s: string) => `${s}-${uid}`;
  return (
    <DiagramFrame
      className={className}
      layout="stack"
      caption={
        <>
          À la jonction entre un mur et un plancher, l&apos;isolation par l&apos;intérieur est interrompue : c&apos;est un
          pont thermique, par lequel la chaleur s&apos;échappe. Posée à l&apos;extérieur, l&apos;isolation passe devant les
          planchers et enveloppe la maison sans coupure.
        </>
      }
    >
      <p className="mb-3 text-xs text-graphite sm:hidden">Faites glisser le schéma pour comparer →</p>
      <svg viewBox="0 0 640 380" className="h-auto w-full min-w-[540px]" role="img" aria-labelledby={id("t")}>
        <title id={id("t")}>Comparaison des ponts thermiques au niveau des planchers, isolation intérieure et extérieure</title>
        <defs>
          <pattern id={id("b")} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="10" fill={mat.brick} />
            <line x1="0" y1="0" x2="0" y2="10" stroke={mat.brickDark} strokeWidth="1.6" />
          </pattern>
          <pattern id={id("w")} width="12" height="10" patternUnits="userSpaceOnUse">
            <rect width="12" height="10" fill={mat.insulant} />
            <path d="M0 5 q 3 -5 6 0 t 6 0" fill="none" stroke={mat.insulantDark} strokeWidth="0.8" />
          </pattern>
        </defs>
        <Panel kind="iti" uid={uid} x={0} />
        <line x1={320} y1={20} x2={320} y2={370} stroke={mat.concrete} />
        <Panel kind="ite" uid={uid} x={330} />
      </svg>
    </DiagramFrame>
  );
}
