// Galerie en colonnes décalées qui défilent à des vitesses différentes
// (« Parallax Scroll »), avec l'effet « Focus Cards » d'Aceternity UI (21st.dev) :
// au survol, les autres photos se floutent et la légende apparaît.
// Mouvement piloté par --p (ScrollProgress, range « view ») ; fixe si l'on
// réduit les animations. Toutes les images sont des photos d'illustration.
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Photo } from "@/data/photos";
import { cn } from "@/lib/utils";
import { ScrollProgress } from "./scroll-progress";

export function PhotoGallery({
  id = "galerie",
  eyebrow = "En images",
  title,
  intro,
  images,
  tone = "dark",
}: {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  images: Photo[];
  tone?: "dark" | "light";
}) {
  const cols = [0, 1, 2].map((c) => images.filter((_, i) => i % 3 === c));
  const ratios = ["aspect-[4/5]", "aspect-[4/3]", "aspect-square", "aspect-[3/4]"];

  return (
    <ScrollProgress
      range="view"
      aria-labelledby={id}
      className={cn("snap-section gallery overflow-hidden py-24 lg:py-36", tone === "dark" ? "bg-ink text-stone" : "bg-sand/50")}
    >
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading id={id} eyebrow={eyebrow} title={title} tone={tone} className="lg:col-span-8" />
          <p className={cn("text-sm lg:col-span-4 lg:pb-3 lg:text-right", tone === "dark" ? "text-stone/60" : "text-graphite")}>
            {intro ?? "Photos d'illustration : les chantiers de CJP Isolation seront présentés dans la page Réalisations."}
          </p>
        </div>

        <div className="focus-grid mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:grid-cols-3">
          {cols.map((col, c) => (
            <div key={c} className={cn("gallery-col grid content-start gap-3 sm:gap-4", c === 2 && "hidden lg:grid")} data-col={c}>
              {col.map((img, i) => (
                <figure
                  key={img.src}
                  data-unveil
                  className={cn("photo-frame group relative overflow-hidden rounded-xl bg-ink-soft", ratios[(i + c) % ratios.length])}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 31vw, 48vw"
                    className="photo-drift object-cover"
                    style={{ objectPosition: img.position }}
                  />
                  <figcaption className="focus-cap absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-black/10 to-transparent px-4 py-5 text-sm font-semibold text-white sm:text-base">
                    {img.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </ScrollProgress>
  );
}

