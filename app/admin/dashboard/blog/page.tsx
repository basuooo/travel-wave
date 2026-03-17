import { AdminHeader } from "@/components/admin/admin-sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { deleteBlogPost } from "@/lib/actions/admin";
import { getBlogPosts } from "@/lib/cms/queries";

export default async function BlogAdminPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <AdminHeader
        title="Blog Posts"
        description="Manage article content, featured posts, metadata-ready structure, and editorial copy for the public blog."
        action={<Button href="/admin/dashboard/blog/new">Add Post</Button>}
      />
      <div className="grid gap-4">
        {posts.map((post) => (
          <Card key={post.slug} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {post.category} • {post.slug}
              </p>
            </div>
            <div className="flex gap-3">
              <Button href={`/admin/dashboard/blog/${"id" in post ? post.id : post.slug}`} variant="secondary">
                Edit
              </Button>
              {"id" in post ? (
                <form action={deleteBlogPost}>
                  <input type="hidden" name="id" value={post.id} />
                  <Button type="submit" variant="ghost">
                    Delete
                  </Button>
                </form>
              ) : null}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
