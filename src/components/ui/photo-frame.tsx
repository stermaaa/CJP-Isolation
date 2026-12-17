import Image from "next/image";
import type { Photo } from "@/data/photos";
import { cn } from "@/lib/utils";

/**
 * Photo arrondie avec la mention « Photo d'illustration » en haut à gauche
 * (jamais en bas, pour ne pas croiser d'autres éléments posés sur la photo).
 */
export function PhotoFrame({
  photo,
  className,
  sizes = "100vw",
  priority,
  children,
  tone = "dark",
}: {
  photo: Photo;
  className?: string;
  sizes?: string;
  priority?: boolean;
  children?: React.ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <figure data-unveil className={cn("photo-frame relative isolate overflow-hidden rounded-[2rem] bg-ink", className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        className="photo-drift -z-10 object-cover"
        style={{ objectPosition: photo.position }}
      />
      <figcaption
        className={cn(
          "absolute top-4 left-4 rounded-full px-3 py-1 text-xs backdrop-blur-md",
          tone === "dark" ? "bg-ink/55 text-stone/85" : "bg-paper/80 text-graphite",
        )}
      >
        Photo d&apos;illustration
      </figcaption>
      {children}
    </figure>
  );
}
