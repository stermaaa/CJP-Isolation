// Page article : colonne de lecture, et colonne latérale collante avec
// sommaire, encart « l'entreprise », appel au devis et articles liés
// (structure de « Article With Author Sidebar », 21st.dev, @olewandowski1/article-5).
import { ArrowLeft, ArrowUpRight, Lightbulb, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CtaBand } from "@/components/sections/cta-band";
import { Eyebrow } from "@/components/ui/section-heading";
import { ShimmerCta } from "@/components/ui/shimmer-cta";
import { company } from "@/data/company";
import { getPost, posts } from "@/data/blog";
import { quoteHref } from "@/data/navigation";
import { services } from "@/data/services";
import type { ProjectType } from "@/lib/contact-schema";
import { JsonLd, pageMetadata, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}` });
}

const dateFr = (d: string) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
const anchor = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Type de travaux pré-choisi dans la demande de devis, selon la rubrique. */
const projectFor = (category: string): ProjectType | undefined =>
  category === "Menuiserie"
    ? "Fenêtres, portes ou volets"
    : category === "Isolation extérieure"
      ? "Isolation par l'extérieur"
      : category === "Isolation intérieure"
        ? "Isolation par l'intérieur"
        : undefined;

/** Métier lié à la rubrique de l'article, pour l'encart de la colonne. */
const serviceFor = (category: string) =>
  category === "Menuiserie"
    ? services.find((s) => s.slug === "menuiserie")
    : category === "Isolation extérieure"
      ? services.find((s) => s.slug === "isolation-exterieure")
      : category === "Isolation intérieure"
        ? services.find((s) => s.slug === "isolation-interieure")
        : undefined;

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = [...posts.filter((p) => p.slug !== post.slug && p.category === post.category), ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category)].slice(0, 3);
  const service = serviceFor(post.category);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: `${siteUrl}${post.image.src}`,
          keywords: post.tags?.join(", "),
          author: { "@type": "Organization", name: company.name },
          publisher: { "@type": "Organization", name: company.name },
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        }}
      />
      <article className="pt-28 pb-20 lg:pt-32">
        <header className="container-site max-w-5xl">
          <Breadcrumbs
            tone="light"
            trail={[
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />
          <Eyebrow className="mt-8">{post.category}</Eyebrow>
          <h1 className="mt-5 max-w-4xl font-display text-h2 text-balance">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-lead text-graphite">{post.excerpt}</p>
          <p className="mt-5 text-sm text-mist">
            Publié le {dateFr(post.date)} · {post.readingMinutes} min de lecture · par {company.name}
          </p>
        </header>
        <figure className="container-site mt-10 max-w-6xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-sand sm:aspect-[21/9]">
            <Image src={post.image.src} alt={post.image.alt} fill preload sizes="(min-width: 1024px) 72rem, 100vw" className="object-cover" style={{ objectPosition: post.image.position }} />
          </div>
          <figcaption className="mt-2 text-xs text-mist">Photo d&apos;illustration</figcaption>
        </figure>

        <div className="container-site mt-14 grid max-w-6xl gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {post.sections.map((s) => (
              <section key={s.heading} aria-labelledby={anchor(s.heading)} className="mt-14 scroll-mt-28 first:mt-0">
                <h2 id={anchor(s.heading)} className="scroll-mt-28 font-display text-h3 text-anthracite">
                  {s.heading}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-4 text-lg leading-relaxed text-graphite">
                    {p}
                  </p>
                ))}
                {s.list ? (
                  <ul className="mt-4 space-y-2">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3 text-lg leading-relaxed text-graphite">
                        <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-orange" />
                        {li}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {s.image ? (
                  <figure className="mt-8">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-sand">
                      <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 46rem, 100vw" className="object-cover" style={{ objectPosition: s.image.position }} />
                    </div>
                    <figcaption className="mt-2 text-sm text-mist">{s.image.alt} (photo d&apos;illustration)</figcaption>
                  </figure>
                ) : null}
                {s.tip ? (
                  <aside className="mt-8 flex gap-4 rounded-2xl bg-[#fff3ea] p-6">
                    <Lightbulb aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-orange-deep" />
                    <p className="leading-relaxed text-anthracite">
                      <strong className="font-semibold">Le conseil de l&apos;artisan. </strong>
                      {s.tip}
                    </p>
                  </aside>
                ) : null}
              </section>
            ))}

            {post.tags ? (
              <ul className="mt-14 flex flex-wrap gap-2 border-t border-border pt-8" aria-label="Mots-clés de l'article">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full bg-sand px-3 py-1 text-sm text-graphite">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
            <Link href="/blog" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-anthracite hover:underline">
              <ArrowLeft className="size-4" aria-hidden="true" /> Tous les articles
            </Link>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <nav aria-label="Sommaire" className="hidden rounded-2xl bg-paper p-6 ring-1 ring-border lg:block">
                <p className="eyebrow text-graphite">Sommaire</p>
                <ol className="mt-4 space-y-2.5 text-sm">
                  {post.sections.map((s, i) => (
                    <li key={s.heading} className="flex gap-3">
                      <span className="text-mist tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <a href={`#${anchor(s.heading)}`} className="text-anthracite hover:text-orange-deep">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="rounded-2xl bg-ink p-6 text-stone">
                <p className="font-display text-title">Un projet&nbsp;? Parlons-en.</p>
                <p className="mt-3 text-sm text-stone/70">
                  {company.name} isole et rénove les maisons à {company.address.city} et dans le Nord : isolation intérieure, extérieure et menuiseries. Le devis est gratuit.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <ShimmerCta href={quoteHref}>Demander un devis</ShimmerCta>
                  <a href={company.phone.href} className="inline-flex items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-stone ring-1 ring-white/20 hover:bg-white/10">
                    <Phone aria-hidden="true" className="size-4" /> {company.phone.display}
                  </a>
                </div>
              </div>

              {service ? (
                <Link href={service.href} className="group block overflow-hidden rounded-2xl bg-white ring-1 ring-border">
                  <div className="relative aspect-[16/9] bg-sand">
                    <Image src={service.image.src} alt="" fill sizes="24rem" className="object-cover" style={{ objectPosition: service.image.position }} />
                  </div>
                  <div className="p-5">
                    <p className="eyebrow text-orange-deep">Notre métier</p>
                    <p className="mt-2 font-display text-lg">{service.title}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
                      Découvrir <ArrowUpRight aria-hidden="true" className="size-4 text-orange transition-transform group-hover:rotate-45" />
                    </span>
                  </div>
                </Link>
              ) : null}
            </div>
          </aside>
        </div>
      </article>

      {related.length ? (
        <section aria-labelledby="a-lire-aussi" className="border-t border-border bg-paper py-20 lg:py-24">
          <div className="container-site">
            <h2 id="a-lire-aussi" className="font-display text-h3">
              À lire aussi
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-border transition-shadow duration-500 hover:shadow-[0_28px_50px_-30px_rgb(0_0_0/0.35)]">
                    <div className="relative aspect-[16/10] bg-sand">
                      <Image src={p.image.src} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" style={{ objectPosition: p.image.position }} />
                    </div>
                    <div className="p-5">
                      <p className="eyebrow text-orange-deep">{p.category}</p>
                      <h3 className="mt-2 font-display text-lg leading-snug group-hover:underline">{p.title}</h3>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <CtaBand project={projectFor(post.category)} />
    </>
  );
}
