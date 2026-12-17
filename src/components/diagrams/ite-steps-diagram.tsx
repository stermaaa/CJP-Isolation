/**
 * Les étapes d'un chantier d'isolation par l'extérieur sous enduit.
 * Chaque vignette est une coupe verticale du pied de mur qui se complète
 * d'étape en étape. Dessin original en SVG.
 */
import { useId } from "react";
import { mat } from "./diagram-kit";

type Step = { title: string; text: string };

export const iteSteps: Step[] = [
  {
    title: "Préparer le support",
    text: "Diagnostic de la façade, nettoyage, reprise des fissures et dépose provisoire des éléments gênants (descentes d'eau, luminaires…).",
  },
  { title: "Poser le rail de départ", text: "Un profilé est fixé en pied de mur, au-dessus du sol, pour aligner et porter le premier rang." },
  {
    title: "Coller les isolants",
    text: "Les panneaux sont encollés et posés du bas vers le haut, à joints décalés, en traitant les angles et les tableaux.",
  },
  { title: "Fixer mécaniquement", text: "Des chevilles à rosace complètent le collage lorsque le système ou le support l'exige." },
  {
    title: "Armer le sous-enduit",
    text: "Une couche de base reçoit un treillis en fibre de verre, renforcé aux angles des ouvertures.",
  },
  { title: "Appliquer la finition", text: "Enduit de finition dans la teinte choisie, puis repose des éléments déposés." },
];

function StepGlyph({ step, uid }: { step: number; uid: string }) {
  const id = (s: string) => `${s}-${uid}`;
  const B0 = 24;
  const B1 = 64; // brique
  const G = B1 + 4; // colle
  const I = G + 34; // isolant
  const M = I + 5; // sous-enduit
  const F = M + 4; // finition
  const top = 14;
  const ground = 132;
  return (
    <svg viewBox="0 0 160 150" className="h-auto w-full" aria-hidden="true">
      <defs>
        <pattern id={id("b")} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill={mat.brick} />
          <line x1="0" y1="0" x2="0" y2="8" stroke={mat.brickDark} strokeWidth="1.4" />
        </pattern>
        <pattern id={id("e")} width="7" height="7" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill={mat.eps} />
          <circle cx="2" cy="2" r="1.2" fill="none" stroke={mat.epsDark} strokeWidth="0.5" />
          <circle cx="5.5" cy="5" r="1" fill="none" stroke={mat.epsDark} strokeWidth="0.5" />
        </pattern>
      </defs>
      {/* sol */}
      <rect x={0} y={ground} width={160} height={18} fill="#e6ddcf" />
      <line x1={0} y1={ground} x2={160} y2={ground} stroke={mat.line} />
      <text x={B0} y={10} fontSize={8} fill={mat.line}>
        int.
      </text>
      <text x={150} y={10} fontSize={8} fill={mat.line} textAnchor="end">
        ext.
      </text>
      {/* mur */}
      <rect x={B0} y={top} width={B1 - B0} height={ground - top + 18} fill={`url(#${id("b")})`} stroke={mat.ink} strokeWidth={0.8} />

      {step === 1 ? (
        <g stroke={mat.orange} strokeWidth={2} fill="none" strokeLinecap="round">
          <circle cx={B1 + 30} cy={52} r={13} />
          <path d={`M${B1 + 39} 61 l14 14`} strokeWidth={3} />
          <path d={`M${B1 + 12} 102 l6 6 l12 -14`} />
          <path d={`M${B1} 34 l-3 6 l3 6 l-3 6`} stroke={mat.ink} strokeWidth={1} />
        </g>
      ) : null}

      {step >= 2 ? (
        <path d={`M${B1} ${ground - 14} H${I + 2} V${ground - 22}`} fill="none" stroke={mat.metalDark} strokeWidth={2.5} />
      ) : null}
      {step === 2 ? <circle cx={B1 + 18} cy={ground - 14} r={10} fill="none" stroke={mat.orange} strokeWidth={2} /> : null}

      {step >= 3 ? (
        <g>
          {[30, 58, 86].map((y) => (
            <ellipse key={y} cx={B1 + 2} cy={y} rx={2.5} ry={7} fill={mat.mortar} stroke="#b9ad9b" strokeWidth={0.6} />
          ))}
          <rect x={G} y={top + 4} width={I - G} height={ground - 14 - top - 4} fill={`url(#${id("e")})`} stroke={mat.epsDark} />
          <line x1={G} y1={64} x2={I} y2={64} stroke={mat.epsDark} />
        </g>
      ) : null}
      {step === 3 ? (
        <path d={`M${I + 14} 110 V40 m-5 8 l5 -8 l5 8`} fill="none" stroke={mat.orange} strokeWidth={2} strokeLinecap="round" />
      ) : null}

      {step >= 4 ? (
        <g>
          {[40, 92].map((y) => (
            <g key={y}>
              <line x1={B1 - 22} y1={y} x2={I} y2={y} stroke={mat.metalDark} strokeWidth={1.6} />
              <rect x={I - 1} y={y - 7} width={3} height={14} fill={mat.metal} stroke={mat.metalDark} strokeWidth={0.6} />
            </g>
          ))}
        </g>
      ) : null}
      {step === 4 ? <circle cx={I} cy={40} r={9} fill="none" stroke={mat.orange} strokeWidth={2} /> : null}

      {step >= 5 ? (
        <g>
          <rect x={I} y={top + 4} width={M - I} height={ground - top - 4} fill="#ddd6ca" stroke="#bdb3a4" strokeWidth={0.6} />
          <line x1={I + 2.5} y1={top + 4} x2={I + 2.5} y2={ground} stroke={mat.orangeDeep} strokeWidth={0.8} strokeDasharray="3 2" />
        </g>
      ) : null}
      {step === 5 ? (
        <path d={`M${M + 10} 60 l8 0 m-8 0 l4 -4 m-4 4 l4 4`} fill="none" stroke={mat.orange} strokeWidth={2} strokeLinecap="round" />
      ) : null}

      {step >= 6 ? <rect x={M} y={top + 4} width={F - M} height={ground - top - 4} fill={mat.orange} /> : null}
      {step === 6 ? (
        <g fill="none" stroke={mat.orange} strokeWidth={2} strokeLinecap="round">
          <path d={`M${F + 6} 56 v36 h10 v-36 z`} fill={mat.metal} stroke={mat.metalDark} strokeWidth={1.2} />
          <path d={`M${F + 16} 74 h12 v-10 h8`} strokeWidth={3} stroke={mat.woodDark} />
        </g>
      ) : null}
    </svg>
  );
}

export function IteStepsDiagram({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <ol className={className ? className : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
      {iteSteps.map((s, i) => (
        <li key={s.title} className="reveal flex flex-col rounded-3xl bg-paper p-6 ring-1 ring-anthracite/[0.06]">
          <div className="rounded-2xl bg-stone p-3">
            <StepGlyph step={i + 1} uid={`${uid}-${i}`} />
          </div>
          <p className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl text-orange-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-title">{s.title}</span>
          </p>
          <p className="mt-2 text-sm text-graphite">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
