import { BlogExplorer } from "@/components/blog/blog-explorer";
import { PageHero } from "@/components/page/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Accent } from "@/components/ui/section-heading";
import { blogCategories, posts } from "@/data/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog : conseils isolation et menuiserie",
  description:
    "Conseils pour isoler et rénover une maison du Nord : combles perdus, isolation intérieure ou extérieure, finitions de façade, fenêtres PVC, bois ou alu, priorités de rénovation.",
  path: "/blog",
});

export default function BlogPage() {
  const cards = posts.map(({ slug, title, excerpt, date, readingMinutes, category, image, tags }) => ({
    slug,
    title,
    excerpt,
    date,
    readingMinutes,
    category,
    image: { src: image.src, position: image.position },
    tags,
  }));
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
        lead="Combles, murs, façade, fenêtres : des articles simples pour comprendre les solutions avant de lancer vos travaux."
        ctas={false}
      />
      <BlogExplorer posts={cards} categories={blogCategories} />
      <CtaBand />
    </>
  );
}
