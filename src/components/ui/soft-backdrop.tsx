import BackgroundPaths from "@/components/21st/background-paths";
import { cn } from "@/lib/utils";

/**
 * Fond clair et frais des en-têtes : halos flous pêche et bleu ciel, et
 * rubans animés « Background Paths » (Kokonut UI, 21st.dev) en gris très léger.
 */
export function SoftBackdrop({ className, paths = true }: { className?: string; paths?: boolean }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -top-[20%] -left-[10%] size-[55vw] max-w-[52rem] rounded-full bg-[#ffd8bd]/70 blur-[110px]" />
      <div className="absolute -top-[25%] right-[-15%] size-[50vw] max-w-[48rem] rounded-full bg-[#d9e8f5]/80 blur-[120px]" />
      <div className="absolute bottom-[-30%] left-[30%] size-[40vw] max-w-[40rem] rounded-full bg-[#fde7d4]/60 blur-[120px]" />
      {paths ? (
        <BackgroundPaths
          className="absolute inset-0 min-h-0 bg-transparent text-anthracite/[0.09] dark:bg-transparent dark:text-anthracite/[0.09]"
          count={30}
          angle={-10}
          speed={0.55}
        >
          {null}
        </BackgroundPaths>
      ) : null}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-paper" />
    </div>
  );
}
