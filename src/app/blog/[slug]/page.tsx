import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CtaBand } from "@/components/sections/cta-band";
import { Eyebrow } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { getPost, posts } from "@/data/blog";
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

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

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
          author: { "@type": "Organization", name: company.name },
          publisher: { "@type": "Organization", name: company.name },
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        }}
      />
      <article className="pt-28 pb-20 lg:pt-32">
        <header className="container-site max-w-4xl">
          <Breadcrumbs
            tone="light"
            trail={[
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />
          <Eyebrow className="mt-8">{post.category}</Eyebrow>
          <h1 className="mt-5 font-display text-h2 text-balance">{post.title}</h1>
          <p className="mt-5 text-lead text-graphite">{post.excerpt}</p>
          <p className="mt-5 text-sm text-mist">
            Publié le {dateFr(post.date)} · {post.readingMinutes} min de lecture
          </p>
        </header>
        <figure className="container-site mt-10 max-w-5xl">
          <div className="relative aspect-[21/9] overflow-hidden rounded-2xl bg-sand">
            <Image src={post.image.src} alt={post.image.alt} fill preload sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" style={{ objectPosition: post.image.position }} />
          </div>
          <figcaption className="mt-2 text-xs text-mist">Photo d&apos;illustration</figcaption>
        </figure>
        <div className="container-site mt-12 max-w-3xl">
          {post.sections.map((s) => (
            <section key={s.heading} className="mt-12 first:mt-0">
              <h2 className="font-display text-title text-anthracite">{s.heading}</h2>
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
            </section>
          ))}
          <Link href="/blog" className="mt-14 inline-flex items-center gap-2 text-sm font-semibold text-anthracite hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" /> Tous les articles
          </Link>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
