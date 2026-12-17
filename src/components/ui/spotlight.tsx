"use client";

/**
 * Halo lumineux qui suit le pointeur (inspiré des « Spotlight Card » /
 * « Glowing Effect » de 21st.dev). Publie --mx / --my sur l'élément ; le rendu
 * est en CSS (.spotlight dans globals.css). Sans souris : aucun effet.
 */
export function Spotlight({ className, children, ...rest }: React.ComponentProps<"li">) {
  return (
    <li
      {...rest}
      className={className ? `spotlight ${className}` : "spotlight"}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </li>
  );
}
