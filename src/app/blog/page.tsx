import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page/page-hero";
import { Accent } from "@/components/ui/section-heading";
import { posts } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Conseils d'isolation et de menuiserie pour les maisons du Nord : isolation intérieure, extérieure, fenêtres et portes.",
  path: "/blog",
});

const dateFr = (d: string) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Blog", path: "/blog" }]}
        eyebrow="Blog"
        title={
          <>
            Conseils et repères <Accent>pour bien isoler.</Accent>
          </>
        }
        lead="Isolation, façade, fenêtres : des articles simples pour comprendre les solutions avant de lancer vos travaux."
        ctas={false}
      />
      <section aria-label="Articles" className="pb-24 lg:pb-32">
        <ul className="container-site grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug} className="reveal">
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_28px_50px_-30px_rgb(0_0_0/0.35)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw" className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04]" style={{ objectPosition: p.image.position }} />
                  <span className="absolute top-3 left-3 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-anthracite backdrop-blur">{p.category}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-mist">
                    {dateFr(p.date)} · {p.readingMinutes} min de lecture
                  </p>
                  <h2 className="mt-2 font-display text-title text-anthracite">{p.title}</h2>
                  <p className="mt-3 text-graphite">{p.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-anthracite">
                    Lire l&apos;article <ArrowUpRight className="size-4 text-orange transition-transform group-hover:rotate-45" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
