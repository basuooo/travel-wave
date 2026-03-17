import { AdminHeader } from "@/components/admin/admin-sidebar";
import { FieldGroup, JsonEditor, LabeledInput, LabeledTextarea } from "@/components/admin/json-editor";
import { Button } from "@/components/ui/button";
import { upsertBlogPost, upsertDestination, upsertVisaCountry } from "@/lib/actions/admin";
import { blogSeed, destinationSeed, visaSeed } from "@/lib/data/seed-content";

export function VisaEditorPage({ mode, visa }: { mode: "create" | "edit"; visa?: any }) {
  const data = visa ?? visaSeed[0];

  return (
    <>
      <AdminHeader title={mode === "create" ? "Add visa country" : `Edit ${data.countryName}`} description="Manage reusable visa content fields including highlights, documents, steps, FAQs, and CTA messaging." />
      <form action={upsertVisaCountry} className="grid gap-6">
        {"id" in data ? <input type="hidden" name="id" value={data.id} /> : null}
        <FieldGroup title="Basic details">
          <LabeledInput name="countryName" label="Country name" defaultValue={mode === "create" ? "" : data.countryName} />
          <LabeledInput name="slug" label="Slug" defaultValue={mode === "create" ? "" : data.slug} />
          <LabeledInput name="categoryName" label="Category name" defaultValue={mode === "create" ? "" : data.categoryName} />
          <LabeledInput name="categorySlug" label="Category slug" defaultValue={mode === "create" ? "" : data.categorySlug} />
          <LabeledTextarea name="excerpt" label="Excerpt" defaultValue={mode === "create" ? "" : data.excerpt} />
          <LabeledInput name="sortOrder" label="Sort order" type="number" defaultValue={mode === "create" ? 0 : data.sortOrder} />
        </FieldGroup>
        <FieldGroup title="Hero and overview">
          <LabeledInput name="heroTitle" label="Hero title" defaultValue={mode === "create" ? "" : data.heroTitle} />
          <LabeledTextarea name="heroText" label="Hero text" defaultValue={mode === "create" ? "" : data.heroText} />
          <LabeledTextarea name="overview" label="Overview" defaultValue={mode === "create" ? "" : data.overview} />
          <LabeledTextarea name="processingTime" label="Processing time" defaultValue={mode === "create" ? "" : data.processingTime} />
          <LabeledTextarea name="fees" label="Fees" defaultValue={mode === "create" ? "" : data.fees} />
          <label className="inline-flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" name="featured" defaultChecked={mode === "edit" ? Boolean(data.featured) : false} />
            Featured country
          </label>
        </FieldGroup>
        <FieldGroup title="Repeatable content">
          <JsonEditor name="highlights" label="Highlights" description='Example: ["Benefit one", "Benefit two"]' defaultValue={mode === "create" ? [] : data.highlights} />
          <JsonEditor name="requiredDocuments" label="Required documents" description='Example: ["Passport", "Bank statement"]' defaultValue={mode === "create" ? [] : data.requiredDocuments} />
          <JsonEditor name="steps" label="Application steps" description='Example: ["Step one", "Step two"]' defaultValue={mode === "create" ? [] : data.steps} />
          <JsonEditor name="services" label="Travel Wave services" description='Example: ["Checklist support", "Reservation support"]' defaultValue={mode === "create" ? [] : data.services} />
          <JsonEditor name="faqs" label="FAQs" description='Example: [{"question":"...","answer":"..."}]' defaultValue={mode === "create" ? [] : data.faqs} />
        </FieldGroup>
        <FieldGroup title="SEO and CTA">
          <LabeledInput name="ctaTitle" label="CTA title" defaultValue={mode === "create" ? "" : data.ctaTitle} />
          <LabeledTextarea name="ctaText" label="CTA text" defaultValue={mode === "create" ? "" : data.ctaText} />
          <LabeledInput name="metaTitle" label="Meta title" defaultValue={mode === "create" ? "" : data.metaTitle} />
          <LabeledTextarea name="metaDescription" label="Meta description" defaultValue={mode === "create" ? "" : data.metaDescription} />
        </FieldGroup>
        <Button type="submit" className="w-fit">
          {mode === "create" ? "Create visa page" : "Save visa page"}
        </Button>
      </form>
    </>
  );
}

export function DestinationEditorPage({ mode, destination }: { mode: "create" | "edit"; destination?: any }) {
  const data = destination ?? destinationSeed[0];

  return (
    <>
      <AdminHeader title={mode === "create" ? "Add destination" : `Edit ${data.name}`} description="Manage domestic destination content including packages, gallery items, included/excluded sections, and FAQs." />
      <form action={upsertDestination} className="grid gap-6">
        {"id" in data ? <input type="hidden" name="id" value={data.id} /> : null}
        <FieldGroup title="Basic details">
          <LabeledInput name="name" label="Destination name" defaultValue={mode === "create" ? "" : data.name} />
          <LabeledInput name="slug" label="Slug" defaultValue={mode === "create" ? "" : data.slug} />
          <LabeledInput name="region" label="Region" defaultValue={mode === "create" ? "" : data.region} />
          <LabeledTextarea name="excerpt" label="Excerpt" defaultValue={mode === "create" ? "" : data.excerpt} />
          <LabeledInput name="sortOrder" label="Sort order" type="number" defaultValue={mode === "create" ? 0 : data.sortOrder} />
          <label className="inline-flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" name="featured" defaultChecked={mode === "edit" ? Boolean(data.featured) : false} />
            Featured destination
          </label>
        </FieldGroup>
        <FieldGroup title="Hero and overview">
          <LabeledInput name="heroTitle" label="Hero title" defaultValue={mode === "create" ? "" : data.heroTitle} />
          <LabeledTextarea name="heroText" label="Hero text" defaultValue={mode === "create" ? "" : data.heroText} />
          <LabeledTextarea name="overview" label="Overview" defaultValue={mode === "create" ? "" : data.overview} />
          <LabeledInput name="ctaTitle" label="CTA title" defaultValue={mode === "create" ? "" : data.ctaTitle} />
          <LabeledTextarea name="ctaText" label="CTA text" defaultValue={mode === "create" ? "" : data.ctaText} />
        </FieldGroup>
        <FieldGroup title="Repeatable content">
          <JsonEditor name="highlights" label="Highlights" description='Example: ["Highlight one", "Highlight two"]' defaultValue={mode === "create" ? [] : data.highlights} />
          <JsonEditor name="packages" label="Packages" description='Example: [{"title":"Package","price":"From EGP ...","duration":"3 nights","description":"..."}]' defaultValue={mode === "create" ? [] : data.packages} />
          <JsonEditor name="includedItems" label="Included items" description='Example: ["Accommodation", "Transfers"]' defaultValue={mode === "create" ? [] : data.includedItems} />
          <JsonEditor name="excludedItems" label="Excluded items" description='Example: ["Personal expenses"]' defaultValue={mode === "create" ? [] : data.excludedItems} />
          <JsonEditor name="itinerary" label="Itinerary" description='Example: ["Arrival", "Excursion day"]' defaultValue={mode === "create" ? [] : data.itinerary} />
          <JsonEditor name="gallery" label="Gallery" description='Example: [{"image":"https://...","title":"Beachfront"}]' defaultValue={mode === "create" ? [] : data.gallery} />
          <JsonEditor name="faqs" label="FAQs" description='Example: [{"question":"...","answer":"..."}]' defaultValue={mode === "create" ? [] : data.faqs} />
        </FieldGroup>
        <Button type="submit" className="w-fit">
          {mode === "create" ? "Create destination" : "Save destination"}
        </Button>
      </form>
    </>
  );
}

export function BlogEditorPage({ mode, post }: { mode: "create" | "edit"; post?: any }) {
  const data = post ?? blogSeed[0];

  return (
    <>
      <AdminHeader title={mode === "create" ? "Add blog post" : `Edit ${data.title}`} description="Manage editorial content using structured article sections with headings and paragraphs." />
      <form action={upsertBlogPost} className="grid gap-6">
        {"id" in data ? <input type="hidden" name="id" value={data.id} /> : null}
        <FieldGroup title="Basic details">
          <LabeledInput name="title" label="Title" defaultValue={mode === "create" ? "" : data.title} />
          <LabeledInput name="slug" label="Slug" defaultValue={mode === "create" ? "" : data.slug} />
          <LabeledInput name="category" label="Category" defaultValue={mode === "create" ? "" : data.category} />
          <LabeledInput name="authorName" label="Author" defaultValue={mode === "create" ? "" : data.authorName} />
          <LabeledInput name="readTime" label="Read time" defaultValue={mode === "create" ? "" : data.readTime} />
          <LabeledInput name="publishedAt" label="Publish date" type="date" defaultValue={mode === "create" ? "" : new Date(data.publishedAt).toISOString().slice(0, 10)} />
          <LabeledInput name="coverImage" label="Cover image URL" defaultValue={mode === "create" ? "" : data.coverImage} />
          <LabeledTextarea name="excerpt" label="Excerpt" defaultValue={mode === "create" ? "" : data.excerpt} />
          <label className="inline-flex items-center gap-3 text-sm font-medium">
            <input type="checkbox" name="featured" defaultChecked={mode === "edit" ? Boolean(data.featured) : false} />
            Featured post
          </label>
        </FieldGroup>
        <FieldGroup title="Article body">
          <JsonEditor name="content" label="Content sections" description='Example: [{"heading":"Section title","paragraphs":["Paragraph one","Paragraph two"]}]' defaultValue={mode === "create" ? [] : data.content} />
        </FieldGroup>
        <Button type="submit" className="w-fit">
          {mode === "create" ? "Create blog post" : "Save blog post"}
        </Button>
      </form>
    </>
  );
}
