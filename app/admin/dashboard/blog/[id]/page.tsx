import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { blogSeed } from "@/lib/data/seed-content";
import { BlogEditorPage } from "@/components/admin/resource-editors";

export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = (await prisma.blogPost.findUnique({ where: { id } }).catch(() => null)) ?? blogSeed.find((item) => item.slug === id);
  if (!post) notFound();
  return <BlogEditorPage mode="edit" post={post as any} />;
}
