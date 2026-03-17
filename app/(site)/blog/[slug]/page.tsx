import Image from "next/image";
import { format } from "date-fns";
import { getBlogOr404 } from "@/lib/cms/queries";

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogOr404(slug);

  return (
    <article className="section-space">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--primary-strong)]">
            {post.category} • {format(new Date(post.publishedAt), "MMM d, yyyy")}
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-[var(--muted)]">{post.excerpt}</p>
          <div className="mt-4 text-sm text-[var(--muted)]">
            By {post.authorName} • {post.readTime}
          </div>
        </div>
        <div className="relative mx-auto mt-10 h-[420px] max-w-5xl overflow-hidden rounded-[36px]">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
        </div>
        <div className="mx-auto mt-12 max-w-3xl space-y-10">
          {(post.content as Array<{ heading: string; paragraphs: string[] }>).map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold">{section.heading}</h2>
              <div className="mt-5 space-y-5 text-base leading-8 text-[var(--muted)]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
