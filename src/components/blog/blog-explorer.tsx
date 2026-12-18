"use client";

// Liste des articles : article vedette en grande image avec la liste des
// suivants à côté (structure de « Split Image Blog List », 21st.dev,
// @ziegfiroyt/blog25), puis filtres par rubrique, recherche et grille de
// cartes (structure de « Blog Listing Page », 21st.dev,
// @clevision/shadcn-studio-blog-component-15).
import { ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export type PostCard = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  category: string;
  image: { src: string; position?: string };
  tags?: string[];
};

const dateFr = (d: string) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function BlogExplorer({ posts, categories }: { posts: PostCard[]; categories: readonly string[] }) {
  const [cat, setCat] = useState<string>("Tous");
  const [q, setQ] = useState("");
  const [featured, ...rest] = posts;
  const used = categories.filter((c) => posts.some((p) => p.category === c));

  const filtered = useMemo(() => {
    const nq = norm(q.trim());
    return posts.filter(
      (p) =>
        (cat === "Tous" || p.category === cat) &&
        (!nq || norm([p.title, p.excerpt, p.category, ...(p.tags ?? [])].join(" ")).includes(nq)),
    );
  }, [posts, cat, q]);

  return (
    <>
      {/* Article vedette + liste */}
      <section aria-label="À la une" className="pb-20 lg:pb-28">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Link href={`/blog/${featured.slug}`} className="group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-6 text-stone sm:p-10 lg:col-span-7 lg:min-h-[36rem]">
            <Image
              src={featured.image.src}
              alt=""
              fill
              preload
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="-z-10 object-cover opacity-80 transition-[scale] duration-1000 ease-out-expo group-hover:scale-[1.03]"
              style={{ objectPosition: featured.image.position }}
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
            <span className="absolute top-5 left-5 rounded-lg bg-orange px-2.5 py-1 text-xs font-semibold text-anthracite">À la une</span>
            <p className="text-sm text-stone/70">
              {featured.category} · {featured.readingMinutes} min de lecture
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-h3 text-balance">{featured.title}</h2>
            <p className="mt-4 max-w-xl text-stone/75">{featured.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold">
              Lire l&apos;article <ArrowUpRight aria-hidden="true" className="size-4 text-orange transition-transform group-hover:rotate-45" />
            </span>
          </Link>

          <ul className="flex flex-col divide-y divide-anthracite/10 lg:col-span-5">
            {rest.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[6.5rem_1fr] items-center gap-5 py-5 first:pt-0 sm:grid-cols-[8rem_1fr]">
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-sand">
                    <Image src={p.image.src} alt="" fill sizes="8rem" className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-105" style={{ objectPosition: p.image.position }} />
                  </div>
                  <div>
                    <p className="eyebrow text-orange-deep">{p.category}</p>
                    <h3 className="mt-2 font-display text-lg leading-snug text-anthracite group-hover:underline">{p.title}</h3>
                    <p className="mt-1 text-sm text-mist">{p.readingMinutes} min de lecture</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tous les articles : filtres + recherche + grille */}
      <section aria-labelledby="tous-les-articles" className="border-t border-border bg-paper py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 id="tous-les-articles" className="font-display text-h3">
              Tous les articles
            </h2>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Rechercher un article</span>
              <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-mist" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Combles, fenêtres, enduit…"
                className="h-12 w-full rounded-full bg-sand pr-4 pl-11 text-[16px] text-anthracite ring-1 ring-transparent outline-none placeholder:text-mist focus:bg-white focus:ring-orange"
              />
            </label>
          </div>

          <div role="group" aria-label="Filtrer par rubrique" className="mt-8 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {["Tous", ...used].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  cat === c ? "bg-anthracite text-stone" : "bg-sand text-anthracite hover:bg-concrete",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <p aria-live="polite" className="mt-6 text-sm text-graphite">
            {filtered.length} article{filtered.length > 1 ? "s" : ""}
          </p>

          {filtered.length ? (
            <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_28px_50px_-30px_rgb(0_0_0/0.35)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                      <Image src={p.image.src} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw" className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04]" style={{ objectPosition: p.image.position }} />
                      <span className="absolute top-3 left-3 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-anthracite backdrop-blur">{p.category}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm text-mist">
                        {dateFr(p.date)} · {p.readingMinutes} min de lecture
                      </p>
                      <h3 className="mt-2 font-display text-title text-anthracite">{p.title}</h3>
                      <p className="mt-3 text-graphite">{p.excerpt}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-anthracite">
                        Lire l&apos;article <ArrowUpRight className="size-4 text-orange transition-transform group-hover:rotate-45" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 rounded-2xl bg-sand p-8 text-graphite">Aucun article ne correspond. Essayez un autre mot, ou une autre rubrique.</p>
          )}
        </div>
      </section>
    </>
  );
}
