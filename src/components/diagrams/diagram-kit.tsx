/**
 * Outils communs aux schémas techniques (SVG dessinés à la main, sans librairie).
 * Couleurs : palette du site + quelques teintes « matière » (brique, isolant, bois)
 * pour que chaque couche soit reconnaissable.
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const mat = {
  ink: "var(--color-anthracite)",
  line: "var(--color-graphite)",
  paper: "var(--color-paper)",
  stone: "var(--color-stone)",
  sand: "var(--color-sand)",
  concrete: "var(--color-concrete)",
  orange: "var(--color-orange)",
  orangeDeep: "var(--color-orange-deep)",
  brick: "#a9563c",
  brickDark: "#7e3d2a",
  mortar: "#d9cfc0",
  insulant: "#f3e2b3",
  insulantDark: "#d9bf7c",
  eps: "#eef0f2",
  epsDark: "#c9ced4",
  render: "#ece6dc",
  wood: "#c79a63",
  woodDark: "#8f6738",
  metal: "#b8bec4",
  metalDark: "#7c848c",
  glass: "#cfe3ea",
  plaster: "#f7f5f1",
  membrane: "#5d7f9c",
  heat: "var(--color-orange)",
  cold: "#5d7f9c",
} as const;

/** Pastille numérotée qui renvoie à la légende. */
export function Badge({ x, y, n, tone = "dark" }: { x: number; y: number; n: number | string; tone?: "dark" | "orange" }) {
  return (
    <g aria-hidden="true">
      <circle cx={x} cy={y} r={11} fill={tone === "orange" ? mat.orange : mat.ink} />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={700}
        fill={tone === "orange" ? mat.ink : "var(--color-paper)"}
      >
        {n}
      </text>
    </g>
  );
}

/** Trait de rappel : de l'élément (x1,y1) vers la pastille (x2,y2), avec un point d'ancrage. */
export function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const mx = x2;
  return (
    <g aria-hidden="true" stroke={mat.ink} strokeWidth={1} fill="none">
      <circle cx={x1} cy={y1} r={2.5} fill={mat.ink} />
      <polyline points={`${x1},${y1} ${mx},${y1} ${x2},${y2}`} />
    </g>
  );
}

/** Flèche de flux de chaleur (ondulée), orange. */
export function HeatArrow({
  x,
  y,
  length = 60,
  angle = 0,
  color = mat.heat,
  dashed = false,
  width = 2.5,
}: {
  x: number;
  y: number;
  length?: number;
  angle?: number;
  color?: string;
  dashed?: boolean;
  width?: number;
}) {
  const w = length - 10;
  const amp = 4;
  const seg = w / 4;
  let d = `M0 0`;
  for (let i = 0; i < 4; i++) {
    d += ` q ${seg / 2} ${i % 2 ? amp : -amp} ${seg} 0`;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} aria-hidden="true">
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? "4 5" : undefined} />
      <path d={`M${w} -6 L${length} 0 L${w} 6 Z`} fill={color} />
    </g>
  );
}

export type LegendItem = { n: number | string; title: string; text?: ReactNode };

/** Légende HTML (lisible, traduisible, accessible) associée au schéma. */
export function Legend({ items, className, columns = 1 }: { items: LegendItem[]; className?: string; columns?: 1 | 2 }) {
  return (
    <ol className={cn("grid gap-x-8 gap-y-4", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((it) => (
        <li key={String(it.n)} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-anthracite text-xs font-bold text-paper tabular-nums"
          >
            {it.n}
          </span>
          <span>
            <span className="font-semibold text-anthracite">{it.title}</span>
            {it.text ? <span className="block text-sm text-graphite">{it.text}</span> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Cadre commun : schéma + légende, avec mention « schéma de principe ». */
export function DiagramFrame({
  children,
  legend,
  caption,
  className,
  legendColumns,
  layout = "side",
}: {
  children: ReactNode;
  legend?: LegendItem[];
  caption?: ReactNode;
  className?: string;
  legendColumns?: 1 | 2;
  layout?: "side" | "stack";
}) {
  return (
    <figure
      className={cn(
        "rounded-[2rem] bg-paper p-5 ring-1 ring-anthracite/[0.06] sm:p-8 lg:p-10",
        legend && layout === "side" && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10",
        className,
      )}
    >
      <div className={cn("-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0", legend && layout === "side" && "lg:col-span-7")}>{children}</div>
      {legend || caption ? (
        <figcaption className={cn("mt-8 lg:mt-0", legend && layout === "side" ? "lg:col-span-5" : "lg:mt-10")}>
          {caption ? <div className="mb-6 text-graphite">{caption}</div> : null}
          {legend ? <Legend items={legend} columns={legendColumns} /> : null}
          <p className="mt-6 text-xs text-graphite">
            Schéma de principe, non contractuel : la composition exacte dépend de votre maison et du devis.
          </p>
        </figcaption>
      ) : null}
    </figure>
  );
}
