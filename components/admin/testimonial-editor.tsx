import { AdminHeader } from "@/components/admin/admin-sidebar";
import { FieldGroup, LabeledInput, LabeledTextarea } from "@/components/admin/json-editor";
import { Button } from "@/components/ui/button";
import { upsertTestimonial } from "@/lib/actions/admin";
import { testimonialSeed } from "@/lib/data/seed-content";

export function TestimonialEditorPage({ mode, testimonial }: { mode: "create" | "edit"; testimonial?: any }) {
  const data = testimonial ?? testimonialSeed[0];

  return (
    <>
      <AdminHeader title={mode === "create" ? "Add testimonial" : `Edit ${data.name}`} description="Manage social proof shown on the homepage." />
      <form action={upsertTestimonial} className="grid gap-6">
        {"id" in data ? <input type="hidden" name="id" value={data.id} /> : null}
        <FieldGroup title="Testimonial details">
          <LabeledInput name="name" label="Client name" defaultValue={mode === "create" ? "" : data.name} />
          <LabeledInput name="role" label="Role or travel type" defaultValue={mode === "create" ? "" : data.role} />
          <LabeledInput name="location" label="Location" defaultValue={mode === "create" ? "" : data.location} />
          <LabeledInput name="rating" label="Rating" type="number" min={1} max={5} defaultValue={mode === "create" ? 5 : data.rating} />
          <LabeledInput name="sortOrder" label="Sort order" type="number" defaultValue={mode === "create" ? 0 : data.sortOrder} />
          <LabeledTextarea name="quote" label="Quote" defaultValue={mode === "create" ? "" : data.quote} />
        </FieldGroup>
        <Button type="submit" className="w-fit">
          {mode === "create" ? "Create testimonial" : "Save testimonial"}
        </Button>
      </form>
    </>
  );
}
