import { AdminHeader } from "@/components/admin/admin-sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { deleteTestimonial } from "@/lib/actions/admin";
import { getTestimonials } from "@/lib/cms/queries";

export default async function TestimonialsAdminPage() {
  const testimonials = await getTestimonials();

  return (
    <>
      <AdminHeader
        title="Testimonials"
        description="Manage homepage testimonials so trust-building conversion content stays editable from the dashboard."
        action={<Button href="/admin/dashboard/testimonials/new">Add Testimonial</Button>}
      />
      <div className="grid gap-4">
        {testimonials.map((item) => {
          const itemId = "id" in item && typeof item.id === "string" ? item.id : String(item.sortOrder);

          return (
            <Card key={item.name + item.quote} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold">{item.name}</h2>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {item.role} | {item.location}
                </p>
              </div>
              <div className="flex gap-3">
                <Button href={`/admin/dashboard/testimonials/${itemId}`} variant="secondary">
                  Edit
                </Button>
                {"id" in item && typeof item.id === "string" ? (
                  <form action={deleteTestimonial}>
                    <input type="hidden" name="id" value={item.id} />
                    <Button type="submit" variant="ghost">
                      Delete
                    </Button>
                  </form>
                ) : null}
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
