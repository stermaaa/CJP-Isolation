"use client";

// « Features Section With Hover Effects » d'Aceternity UI (Manu Arora), MIT.
// https://21st.dev/@manuarora700/components/feature-section-with-hover-effects
// Structure, survol (dégradé, barre latérale qui s'allonge, titre qui glisse)
// et apparition échelonnée repris de l'original. Adaptations CJP : contenu en
// props, grille de 3 colonnes (6 éléments), couleurs du site (barre orange).
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export type HoverFeature = { title: string; description: string; icon: React.ReactNode };

export function FeaturesSectionWithHoverEffects({ features, className }: { features: HoverFeature[]; className?: string }) {
  return (
    <div className={cn("relative z-10 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3", className)}>
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({ title, description, icon, index }: HoverFeature & { index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={cn(
        "group/feature relative flex flex-col border-border py-6 lg:border-r lg:py-10",
        index % 3 === 0 && "lg:border-l",
        index < 3 && "lg:border-b",
      )}
    >
      {index < 3 && (
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-t from-[#fff1e6] to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100" />
      )}
      {index >= 3 && (
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-b from-[#fff1e6] to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100" />
      )}
      <div className="relative z-10 mb-4 px-10 text-graphite">{icon}</div>
      <div className="relative z-10 mb-2 px-10 text-lg font-bold">
        <div className="absolute inset-y-0 left-0 h-6 w-1 origin-center rounded-tr-full rounded-br-full bg-concrete transition-all duration-200 group-hover/feature:h-8 group-hover/feature:bg-orange" />
        <span className="inline-block text-anthracite transition duration-200 group-hover/feature:translate-x-2">{title}</span>
      </div>
      <p className="relative z-10 max-w-xs px-10 text-sm text-graphite">{description}</p>
    </motion.div>
  );
};
