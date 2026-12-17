/**
 * Schéma éclaté d'une isolation thermique par l'extérieur sous enduit
 * (système dit « ITE sous enduit » / ETICS), couche par couche.
 * Dessin original en SVG, vue axonométrique « pelée » : chaque couche est
 * découpée en escalier pour laisser voir celle du dessous.
 */
import { useId } from "react";
import { Badge, DiagramFrame, mat, type LegendItem } from "./diagram-kit";

const OX = 60;
const OY = 440;
const K1 = 0.85; // décalage horizontal par unité d'épaisseur (vers la droite)
const K2 = 0.5; // décalage vertical par unité d'épaisseur (vers le bas)
const H = 340;
const XE = 470;

// Projection axonométrique : x le long du mur, y vers le haut, z = épaisseur vers l'extérieur.
const P = (x: number, y: number, z: number) => [OX + x + z * K1, OY - y + z * K2] as const;
const pts = (...p: (readonly [number, number])[]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

type Layer = { z0: number; z1: number; xs: number; fill: string; side: string; top: string; pattern?: string };

export const iteLegend: LegendItem[] = [
  { n: 1, title: "Mur existant", text: "Brique, parpaing ou béton : le support est vérifié et préparé (nettoyage, purge des parties instables)." },
  { n: 2, title: "Mortier-colle", text: "Appliqué en boudin périphérique et en plots, ou en plein, selon le support et le système." },
  { n: 3, title: "Rail de départ", text: "Profilé fixé en pied de mur : il aligne et soutient le premier rang d'isolant." },
  { n: 4, title: "Panneaux isolants", text: "Polystyrène, laine de roche ou fibre de bois, posés à joints décalés, sans vide entre les panneaux." },
  { n: 5, title: "Chevilles à rosace", text: "Fixation mécanique complémentaire, quand le système ou le support l'exige." },
  { n: 6, title: "Sous-enduit armé", text: "Couche de base dans laquelle est noyé un treillis en fibre de verre qui limite la fissuration." },
  { n: 7, title: "Enduit de finition", text: "Teinte et grain au choix dans le nuancier. Alternative : bardage ou plaquettes de parement." },
];

export function IteLayersDiagram({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const id = (s: string) => `${s}-${uid}`;

  const layers: Layer[] = [
    { z0: 0, z1: 56, xs: 0, fill: `url(#${id("brick")})`, side: `url(#${id("brickcut")})`, top: mat.brick },
    { z0: 56, z1: 64, xs: 70, fill: `url(#${id("glue")})`, side: mat.mortar, top: mat.mortar },
    { z0: 64, z1: 132, xs: 130, fill: `url(#${id("eps")})`, side: `url(#${id("eps")})`, top: "#f7f8f9" },
    { z0: 132, z1: 140, xs: 290, fill: `url(#${id("mesh")})`, side: "#ddd6ca", top: "#ddd6ca" },
    { z0: 140, z1: 146, xs: 370, fill: `url(#${id("render")})`, side: "#e3d6c2", top: "#efe6d8" },
  ];

  // Joints des panneaux isolants (rangs de 60, joints décalés)
  const iso = layers[2];
  const isoFront = (x: number, y: number) => P(x, y, iso.z1);
  const joints: string[] = [];
  for (let y = 60; y < H; y += 60) {
    const [a, b] = isoFront(iso.xs, y);
    const [c, d] = isoFront(XE, y);
    joints.push(`M${a} ${b} L${c} ${d}`);
  }
  for (let row = 0; row < Math.ceil(H / 60); row++) {
    const off = row % 2 ? 60 : 0;
    for (let x = iso.xs + 60 + off; x < XE; x += 120) {
      const [a, b] = isoFront(x, row * 60);
      const [c, d] = isoFront(x, Math.min(H, row * 60 + 60));
      joints.push(`M${a} ${b} L${c} ${d}`);
    }
  }
  const dowels = [
    [165, 50], [245, 50], [205, 110], [165, 170], [245, 170], [205, 230], [165, 290], [245, 290],
  ].map(([x, y]) => isoFront(x, y));

  // Rail de départ en pied d'isolant
  const railLip = [P(iso.xs, 0, iso.z1 + 2), P(XE, 0, iso.z1 + 2), P(XE, 12, iso.z1 + 2), P(iso.xs, 12, iso.z1 + 2)];

  // Ancrages des pastilles (point sur la couche) et position des pastilles
  const anchor = (i: number, y: number, dx = 0) => {
    const l = layers[i];
    const next = layers[i + 1]?.xs ?? XE;
    return P((l.xs + next) / 2 + dx, y, l.z1);
  };
  const callouts: { n: number; a: readonly [number, number]; b: [number, number] }[] = [
    { n: 1, a: anchor(0, 300), b: [anchor(0, 300)[0], 40] },
    { n: 2, a: anchor(1, 300), b: [anchor(1, 300)[0], 40] },
    { n: 4, a: P(270, 300, iso.z1), b: [P(270, 300, iso.z1)[0], 40] },
    { n: 6, a: anchor(3, 300), b: [anchor(3, 300)[0], 40] },
    { n: 7, a: anchor(4, 300), b: [anchor(4, 300)[0], 40] },
    { n: 3, a: P(iso.xs + 20, 4, iso.z1 + 2), b: [P(iso.xs + 20, 4, iso.z1 + 2)[0], 545] },
    { n: 5, a: dowels[6] as readonly [number, number], b: [dowels[6][0] - 70, dowels[6][1] + 40] },
  ];

  return (
    <DiagramFrame className={className} legend={iteLegend}>
      <svg viewBox="0 0 740 570" className="h-auto w-full" role="img" aria-labelledby={id("t")}>
        <title id={id("t")}>
          Composition d&apos;une isolation par l&apos;extérieur sous enduit, du mur existant à la finition
        </title>
        <defs>
          <pattern id={id("brick")} width="44" height="24" patternUnits="userSpaceOnUse">
            <rect width="44" height="24" fill={mat.mortar} />
            <rect x="1" y="1" width="42" height="10" rx="1" fill={mat.brick} />
            <rect x="-21" y="13" width="42" height="10" rx="1" fill="#b4604a" />
            <rect x="23" y="13" width="42" height="10" rx="1" fill="#9e4d35" />
          </pattern>
          <pattern id={id("brickcut")} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" fill={mat.brick} />
            <line x1="0" y1="0" x2="0" y2="8" stroke={mat.brickDark} strokeWidth="1.4" />
          </pattern>
          <pattern id={id("glue")} width="30" height="30" patternUnits="userSpaceOnUse">
            <rect width="30" height="30" fill={mat.brick} opacity="0.45" />
            <ellipse cx="15" cy="15" rx="6" ry="5.5" fill={mat.mortar} stroke="#b9ad9b" />
          </pattern>
          <pattern id={id("eps")} width="9" height="9" patternUnits="userSpaceOnUse">
            <rect width="9" height="9" fill={mat.eps} />
            <circle cx="2.5" cy="2.5" r="1.6" fill="none" stroke={mat.epsDark} strokeWidth="0.6" />
            <circle cx="7" cy="6.5" r="1.4" fill="none" stroke={mat.epsDark} strokeWidth="0.6" />
          </pattern>
          <pattern id={id("mesh")} width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#e4ddd1" />
            <path d="M0 0 H10 M0 0 V10" stroke={mat.orangeDeep} strokeWidth="0.8" opacity="0.55" />
          </pattern>
          <pattern id={id("render")} width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill={mat.render} />
            <circle cx="1.5" cy="2" r="0.7" fill="#cbbfae" />
            <circle cx="4.5" cy="4.8" r="0.6" fill="#d8cdbd" />
          </pattern>
        </defs>

        {/* Repères */}
        <text x={OX} y={OY - H - 40} fontSize={13} fill={mat.line}>
          ← Intérieur
        </text>
        <text x={P(XE, 0, 146)[0] + 10} y={P(XE, 0, 146)[1] + 40} fontSize={13} fill={mat.line} textAnchor="end">
          Extérieur →
        </text>

        {/* Sol */}


        {layers.map((l, i) => {
          const front = pts(P(l.xs, 0, l.z1), P(XE, 0, l.z1), P(XE, H, l.z1), P(l.xs, H, l.z1));
          const top = pts(P(l.xs, H, l.z0), P(XE, H, l.z0), P(XE, H, l.z1), P(l.xs, H, l.z1));
          const right = pts(P(XE, 0, l.z0), P(XE, H, l.z0), P(XE, H, l.z1), P(XE, 0, l.z1));
          return (
            <g key={i} stroke={mat.ink} strokeWidth={0.9} strokeLinejoin="round">
              <polygon points={top} fill={l.top} />
              <polygon points={right} fill={l.side} />
              <polygon points={front} fill={l.fill} />
              {i === 2 ? (
                <>
                  <path d={joints.join(" ")} stroke={mat.epsDark} strokeWidth={1.2} fill="none" />
                  {dowels.map(([x, y], k) => (
                    <g key={k}>
                      <circle cx={x} cy={y} r={7.5} fill="#fdfdfd" stroke={mat.metalDark} strokeWidth={1} />
                      <circle cx={x} cy={y} r={2} fill={mat.metalDark} stroke="none" />
                    </g>
                  ))}
                  <polygon points={pts(...railLip)} fill={mat.metal} stroke={mat.metalDark} />
                </>
              ) : null}
            </g>
          );
        })}

        {/* Coupe : chaque couche est visible en tranche à droite */}
        {(() => {
          const [x, y] = P(XE, H + 26, 70);
          return (
            <text x={x + 14} y={y} fontSize={12} fill={mat.line}>
              Vue en coupe
            </text>
          );
        })()}
        {callouts.map(({ n, a, b }) => (
          <g key={n} aria-hidden="true">
            <circle cx={a[0]} cy={a[1]} r={3} fill={mat.ink} />
            <path d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`} stroke={mat.ink} strokeWidth={1} />
            <Badge x={b[0]} y={b[1]} n={n} tone={n === 7 ? "orange" : "dark"} />
          </g>
        ))}
      </svg>
    </DiagramFrame>
  );
}
