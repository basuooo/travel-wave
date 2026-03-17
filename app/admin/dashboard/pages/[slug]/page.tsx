import { notFound } from "next/navigation";
import { AdminHeader } from "@/components/admin/admin-sidebar";
import { FieldGroup, JsonEditor, LabeledInput, LabeledTextarea } from "@/components/admin/json-editor";
import { Button } from "@/components/ui/button";
import { upsertPageContent } from "@/lib/actions/admin";
import { getPageContent } from "@/lib/cms/queries";
import { pageSeed } from "@/lib/data/seed-content";

export default async function PageContentEditor({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPageContent(slug);
  if (!page) notFound();
  const sections = (page.sections || pageSeed.find((item) => item.slug === slug)?.sections || {}) as any;
  const hero = sections.hero || {};

  return (
    <>
      <AdminHeader title={`Edit ${slug} page`} description="Edit singleton page content and structured sections. JSON sections are used to keep content editable without hardcoding it into UI components." />
      <form action={upsertPageContent} className="grid gap-6">
        <input type="hidden" name="slug" value={slug} />
        <FieldGroup title="Core page details">
          <LabeledInput name="title" label="SEO title" defaultValue={page.title} />
          <LabeledTextarea name="subtitle" label="Subtitle" defaultValue={page.subtitle || ""} />
          {slug !== "home" ? (
            <>
              <LabeledInput name="heroTitle" label="Hero title" defaultValue={page.heroTitle || ""} />
              <LabeledTextarea name="heroText" label="Hero text" defaultValue={page.heroText || ""} />
              <LabeledInput name="heroPrimary" label="Primary CTA" defaultValue={page.heroPrimary || ""} />
              <LabeledInput name="heroSecondary" label="Secondary CTA" defaultValue={page.heroSecondary || ""} />
            </>
          ) : null}
        </FieldGroup>
        {slug === "home" ? (
          <FieldGroup
            title="Homepage hero banner"
            description="This section controls the premium banner at the top of the homepage. These fields are rendered directly on the frontend."
          >
            <LabeledInput name="heroBadge" label="Hero badge / small label" defaultValue={hero.badge || ""} />
            <LabeledInput name="heroTitle" label="Hero Title" defaultValue={hero.title || page.heroTitle || ""} />
            <LabeledTextarea name="heroText" label="Hero Subtitle" defaultValue={hero.subtitle || page.heroText || ""} />
            <LabeledInput name="heroPrimary" label="Primary CTA Label" defaultValue={hero.primaryLabel || page.heroPrimary || ""} />
            <LabeledInput name="heroPrimaryHref" label="Primary CTA Link" defaultValue={hero.primaryHref || "/contact"} />
            <LabeledInput name="heroSecondary" label="Secondary CTA Label" defaultValue={hero.secondaryLabel || page.heroSecondary || ""} />
            <LabeledInput name="heroSecondaryHref" label="Secondary CTA Link" defaultValue={hero.secondaryHref || "/contact"} />
            <LabeledInput name="heroBackgroundImage" label="Hero Background Image" defaultValue={hero.backgroundImage || ""} />
            <LabeledInput
              name="heroOverlayOpacity"
              label="Overlay Opacity"
              type="number"
              min={0}
              max={100}
              defaultValue={hero.overlayOpacity ?? 58}
              description="Use a value between 0 and 100 to control text readability over the hero image."
            />
          </FieldGroup>
        ) : null}
        <FieldGroup title="Structured sections" description="Edit repeatable sections as JSON arrays or objects. The default seeded shapes are included for reference and can be expanded.">
          <JsonEditor
            name="sections"
            label="Sections JSON"
            description="Update cards, FAQs, process steps, testimonials, contact cards, and other reusable page-specific content."
            defaultValue={sections}
          />
        </FieldGroup>
        <Button type="submit" className="w-fit">
          Save page content
        </Button>
      </form>
    </>
  );
}
