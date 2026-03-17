import { ContentHero, FeatureGrid, SplitCta } from "@/components/sections/content-sections";
import { Card } from "@/components/ui/card";
import { getPageContent } from "@/lib/cms/queries";

export default async function AboutPage() {
  const page = await getPageContent("about");
  const sections = (page?.sections || {}) as any;

  return (
    <>
      <ContentHero eyebrow="About Us" title={page?.heroTitle || ""} text={page?.heroText || ""} stats={[{ label: "Focus", value: "Visa, tourism, flights, hotels" }, { label: "Approach", value: "Guided, premium, conversion-ready" }]} />
      <section className="section-space">
        <div className="container grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-semibold">Mission</h2>
            <p className="mt-4 text-sm leading-8 text-[var(--muted)]">{sections.mission}</p>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold">Vision</h2>
            <p className="mt-4 text-sm leading-8 text-[var(--muted)]">{sections.vision}</p>
          </Card>
        </div>
      </section>
      <FeatureGrid eyebrow="Trust" title="Why clients trust Travel Wave" items={sections.trustPoints || []} />
      <FeatureGrid eyebrow="Service Highlights" title="What we do best" items={sections.serviceHighlights || []} />
      <SplitCta title={sections.finalCta?.title || ""} text={sections.finalCta?.text || ""} button={{ label: "Contact Travel Wave", href: "/contact" }} image="https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1200&q=80" />
    </>
  );
}
