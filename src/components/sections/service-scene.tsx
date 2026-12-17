// Petites scènes animées des métiers (coupe de mur, fenêtre qui s'ouvre),
// dans l'esprit du bento « Pourquoi CJP ». Purement décoratives.
import type { Service } from "@/data/services";

const layerSets: Record<"isolation-exterieure" | "isolation-interieure", { label: string; className: string }[]> = {
  "isolation-interieure": [
    { label: "Plaque", className: "bg-white" },
    { label: "Isolant", className: "bg-[repeating-linear-gradient(135deg,#f4e7c9_0_6px,#efdcb3_6px_12px)]" },
    { label: "Mur", className: "bg-[repeating-linear-gradient(0deg,#b8a99a_0_10px,#a8998a_10px_11px)]" },
  ],
  "isolation-exterieure": [
    { label: "Mur", className: "bg-[repeating-linear-gradient(0deg,#b8a99a_0_10px,#a8998a_10px_11px)]" },
    { label: "Isolant", className: "bg-[repeating-linear-gradient(135deg,#f4e7c9_0_6px,#efdcb3_6px_12px)]" },
    { label: "Finition", className: "bg-[#ece6dc]" },
  ],
};

export function ServiceScene({ slug }: { slug: Service["slug"] }) {
  if (slug === "menuiserie") {
    return (
      <div aria-hidden="true" className="svc-scene svc-in flex items-center gap-4" style={{ "--i": -1 } as React.CSSProperties}>
        <div className="relative h-20 w-16 rounded-md border-[3px] border-white/90 bg-[#cfe0ee]/40 [perspective:240px]">
          <span className="win-sash absolute inset-0.5 origin-left rounded-sm border-2 border-white/90 bg-[linear-gradient(135deg,rgb(255_255_255/0.55),rgb(255_255_255/0.1))]" />
        </div>
        <p className="text-xs leading-snug text-stone/75">
          Fenêtres, portes,
          <br />
          volets, garage
        </p>
      </div>
    );
  }
  const layers = layerSets[slug];
  return (
    <div aria-hidden="true" className="svc-scene svc-in" style={{ "--i": -1 } as React.CSSProperties}>
      <div className="flex h-20 items-stretch gap-1">
        {layers.map((l, i) => (
          <div key={l.label} className="flex w-14 flex-col items-center gap-1.5">
            <span
              className={`layer-grow w-full flex-1 rounded-sm ring-1 ring-black/10 ${l.className}`}
              style={{ animationDelay: `${i * 0.5}s` }}
            />
            <span className="text-[11px] font-semibold text-stone/75">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
