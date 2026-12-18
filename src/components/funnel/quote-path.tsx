// Fil d'Ariane de la demande : montre clairement ce qui se passe après l'envoi.
// Reprend les étapes de l'accueil (« Votre projet, étape par étape »).
import { cn } from "@/lib/utils";

const path = ["Votre projet", "Vos coordonnées", "Nous vous recontactons", "Devis détaillé"];

export function QuotePath({ className }: { className?: string }) {
  return (
    <ol aria-label="Déroulé de la demande" className={cn("grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4", className)}>
      {path.map((p, i) => (
        <li key={p} className="flex items-center gap-2.5 text-sm">
          <span
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold tabular-nums",
              i < 2 ? "bg-orange text-white" : "bg-white text-graphite ring-1 ring-border",
            )}
          >
            {i + 1}
          </span>
          <span className={i < 2 ? "font-semibold text-anthracite" : "text-graphite"}>{p}</span>
        </li>
      ))}
    </ol>
  );
}
