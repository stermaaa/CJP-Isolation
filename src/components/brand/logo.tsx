import { cn } from "@/lib/utils";
import { LOGO_COLORS, LOGO_PATHS } from "./logo-paths";

type LogoProps = {
  /**
   * - `full` : logo officiel complet (maison + « ISOLATION » dessous)
   * - `mark` : symbole seul (maison + cjp), pour favicon et petits formats
   * - `horizontal` : symbole + « ISOLATION » côte à côte, pour le header
   *   (déclinaison à faire valider par l'entreprise)
   */
  variant?: "full" | "mark" | "horizontal";
  /** `light` = pour fond clair, `dark` = pour fond sombre (toit et socle passent en clair). */
  tone?: "light" | "dark";
  className?: string;
  title?: string;
};

const LIGHT_ON_DARK = "#F3F0EA";

export function Logo({ variant = "horizontal", tone = "light", className, title = "CJP Isolation" }: LogoProps) {
  const structure = tone === "dark" ? LIGHT_ON_DARK : LOGO_COLORS.anthracite;

  const house = (
    <>
      <path fill={structure} d={LOGO_PATHS.roof} />
      <path fill={LOGO_COLORS.orange} d={LOGO_PATHS.box} />
      <path fill={LOGO_COLORS.anthracite} d={LOGO_PATHS.letters} />
      <path fill={structure} d={LOGO_PATHS.bar} />
    </>
  );

  const viewBox =
    variant === "full" ? "260 40 1192 1420" : variant === "mark" ? "260 40 1192 1198" : "260 40 2960 1198";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      role="img"
      aria-label={title}
      className={cn("block h-auto", className)}
    >
      <title>{title}</title>
      {house}
      {variant === "full" && <path fill={LOGO_COLORS.orangeVif} d={LOGO_PATHS.wordmark} />}
      {variant === "horizontal" && (
        // Le mot « ISOLATION » du logo, agrandi et centré verticalement à droite du symbole.
        <path
          fill={tone === "dark" ? LOGO_COLORS.orange : LOGO_COLORS.orangeVif}
          d={LOGO_PATHS.wordmark}
          transform="translate(1028 -1545) scale(1.6)"
        />
      )}
    </svg>
  );
}

/** Le mot « ISOLATION » seul, issu du logo : utilisé en très grand dans le footer. */
export function LogoWordmark({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="343 1291 1025 147"
      aria-hidden="true"
      className={cn("block h-auto", className)}
      preserveAspectRatio="xMidYMid meet"
    >
      <path fill="currentColor" d={LOGO_PATHS.wordmark} />
    </svg>
  );
}
