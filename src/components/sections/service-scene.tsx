// Petites cartes animées des métiers, dans le même langage que le bento
// « Pourquoi CJP » : carte blanche nette, éléments d'interface sobres,
// animations CSS en boucle. Purement décoratives (aria-hidden).
import { AppWindow, Check, Layers, ListChecks } from "lucide-react";
import type { Service } from "@/data/services";

function Shell({ icon: Icon, title, children }: { icon: typeof Layers; title: string; children: React.ReactNode }) {
  return (
    <div aria-hidden="true" className="svc-scene svc-in" style={{ "--i": -1 } as React.CSSProperties}>
      <div className="flex items-center gap-2 text-[11px] font-bold text-anthracite">
        <span className="grid size-5 place-items-center rounded-md bg-[#fff3ea] text-orange-deep">
          <Icon className="size-3" strokeWidth={2.2} />
        </span>
        {title}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/** Isolation extérieure : la coupe du mur se construit couche par couche. */
function FacadeScene() {
  const rows = [
    { label: "Mur existant", bar: "bg-[repeating-linear-gradient(90deg,#c9bfb5_0_14px,#bdb2a7_14px_15px)]", grow: false },
    { label: "Isolant", bar: "bg-[repeating-linear-gradient(135deg,#f1d49b_0_5px,#e6c27e_5px_10px)]", grow: true },
    { label: "Finition", bar: "finish-cycle", grow: true },
  ];
  return (
    <Shell icon={Layers} title="Coupe de la façade">
      <ul className="space-y-2">
        {rows.map((r, i) => (
          <li key={r.label} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-[11px] font-medium text-graphite">{r.label}</span>
            <span className="h-3 flex-1 overflow-hidden rounded-[4px] bg-sand ring-1 ring-black/[0.04]">
              <span
                className={`block h-full rounded-[4px] ${r.bar} ${r.grow ? "bar-grow" : ""}`}
                style={{ animationDelay: `${i * 0.45}s` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/** Isolation intérieure : les zones traitées se cochent l'une après l'autre. */
function ZonesScene() {
  const zones = ["Murs", "Rampants", "Combles perdus", "Planchers bas"];
  return (
    <Shell icon={ListChecks} title="Points traités">
      <ul className="grid grid-cols-2 gap-1.5">
        {zones.map((z, i) => (
          <li key={z} className="zone-row flex items-center gap-1.5 rounded-md bg-sand/80 px-2 py-1.5 text-[11px] font-semibold text-anthracite" style={{ animationDelay: `${i * 0.6}s` }}>
            <span className="zone-check grid size-4 place-items-center rounded-[4px] bg-white text-white ring-1 ring-border" style={{ animationDelay: `${i * 0.6}s` }}>
              <Check className="size-3" strokeWidth={3.2} />
            </span>
            {z}
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/** Menuiserie : le matériau change, la fenêtre suit. */
function WindowScene() {
  return (
    <Shell icon={AppWindow} title="Votre menuiserie">
      <div className="flex items-center gap-4">
        <div className="relative grid h-16 w-14 shrink-0 grid-cols-2 gap-[3px] rounded-[5px] p-[4px] win-frame">
          <span className="rounded-[2px] bg-[linear-gradient(160deg,#e8f1f8,#c9dcea)]" />
          <span className="rounded-[2px] bg-[linear-gradient(160deg,#e8f1f8,#c9dcea)]" />
        </div>
        <div className="relative grid flex-1 grid-cols-3 rounded-lg bg-sand p-0.5 text-center text-[11px] font-semibold text-graphite">
          <span aria-hidden="true" className="mat-pill absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-md bg-white shadow-sm ring-1 ring-black/[0.05]" />
          <span className="relative py-1">PVC</span>
          <span className="relative py-1">Bois</span>
          <span className="relative py-1">Alu</span>
        </div>
      </div>
    </Shell>
  );
}

export function ServiceScene({ slug }: { slug: Service["slug"] }) {
  if (slug === "menuiserie") return <WindowScene />;
  if (slug === "isolation-interieure") return <ZonesScene />;
  return <FacadeScene />;
}
