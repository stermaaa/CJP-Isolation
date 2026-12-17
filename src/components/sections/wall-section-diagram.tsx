/**
 * Motif signature du site : une coupe de mur dessinée comme sur un plan
 * d'architecte (finition, isolant, maçonnerie, doublage intérieur).
 * Purement décoratif, mais légendé pour rester compréhensible.
 */
export function WallSectionDiagram({ className }: { className?: string }) {
  const layers = [
    { x: 40, w: 14, label: "Finition extérieure", sub: "enduit, bardage, parement", y: 70 },
    { x: 54, w: 86, label: "Isolant extérieur", sub: "isolation thermique par l'extérieur", y: 150 },
    { x: 140, w: 110, label: "Mur existant", sub: "maçonnerie", y: 230 },
    { x: 250, w: 60, label: "Isolation intérieure", sub: "doublage des murs", y: 310 },
  ];

  // Symbole normalisé de l'isolant souple : une ligne en boucles.
  const insulation = (x: number, w: number) => {
    const loops: string[] = [];
    const r = w / 2;
    for (let y = 30; y < 470; y += r * 0.9) {
      loops.push(`M${x} ${y} Q ${x + w / 2} ${y - r * 0.9} ${x + w} ${y}`);
      loops.push(`M${x} ${y} Q ${x + w / 2} ${y + r * 0.9} ${x + w} ${y}`);
    }
    return loops.join(" ");
  };

  return (
    <figure className={className}>
      <svg viewBox="0 0 640 500" className="h-auto w-full" role="img" aria-labelledby="wall-title wall-desc">
        <title id="wall-title">Coupe d&apos;un mur isolé</title>
        <desc id="wall-desc">
          De l&apos;extérieur vers l&apos;intérieur : finition, isolant extérieur, mur existant et isolation intérieure.
        </desc>
        <defs>
          <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="10" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          </pattern>
          <clipPath id="clip-ite">
            <rect x="54" y="30" width="86" height="440" />
          </clipPath>
          <clipPath id="clip-iti">
            <rect x="250" y="30" width="60" height="440" />
          </clipPath>
        </defs>

        {/* Repère extérieur / intérieur */}
        <text x="20" y="18" className="fill-current text-[11px] tracking-[0.16em] uppercase opacity-60">
          Ext.
        </text>
        <text x="292" y="18" className="fill-current text-[11px] tracking-[0.16em] uppercase opacity-60">
          Int.
        </text>

        {/* Finition (orange, comme le carré du logo) */}
        <rect x="40" y="30" width="14" height="440" fill="var(--color-orange)" />
        {/* Isolant extérieur */}
        <rect x="54" y="30" width="86" height="440" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d={insulation(54, 86)} clipPath="url(#clip-ite)" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7" />
        {/* Maçonnerie */}
        <rect x="140" y="30" width="110" height="440" fill="url(#hatch)" stroke="currentColor" strokeWidth="1.5" />
        {/* Isolation intérieure + plaque */}
        <rect x="250" y="30" width="60" height="440" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d={insulation(250, 52)} clipPath="url(#clip-iti)" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7" />
        <rect x="302" y="30" width="8" height="440" fill="currentColor" opacity="0.85" />

        {/* Légendes */}
        {layers.map((l) => (
          <g key={l.label}>
            <circle cx={l.x + l.w / 2} cy={l.y} r="3.5" fill="currentColor" />
            <line x1={l.x + l.w / 2} y1={l.y} x2="360" y2={l.y} stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 3" />
            <text x="372" y={l.y - 2} className="fill-current font-display text-[17px] font-medium">
              {l.label}
            </text>
            <text x="372" y={l.y + 18} className="fill-current text-[13px] opacity-60">
              {l.sub}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
