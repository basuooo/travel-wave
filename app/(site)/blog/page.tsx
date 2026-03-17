import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { ContentHero } from "@/components/sections/content-sections";
import { Card } from "@/components/ui/card";
import { getBlogPosts } from "@/lib/cms/queries";

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <ContentHero
        eyebrow="Blog"
        title="Travel, visa, and destination insights designed to help travelers plan with more confidence."
        text="A scalable blog structure with listing and single article pages, ready for future CMS enrichment and SEO refinement."
        stats={[
          { label: "Sample posts", value: String(posts.length) },
          { label: "Content themes", value: "Visas, flying, domestic travel" }
        ]}
      />
      <section className="section-space">
        <div className="container grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.slug} className="overflow-hidden p-0">
              <div className="relative h-60">
                <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                  {post.category} • {format(new Date(post.publishedAt), "MMM d, yyyy")}
                </div>
                <h2 className="mt-4 text-2xl font-semibold leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex text-sm font-semibold text-[var(--primary)]">
                  Read article
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
