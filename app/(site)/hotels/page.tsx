import { InquiryForm } from "@/components/forms/inquiry-form";
import { ContentHero, FaqSection, FeatureGrid, RouteChips, SplitCta } from "@/components/sections/content-sections";
import { getPageContent } from "@/lib/cms/queries";

export default async function HotelsPage() {
  const page = await getPageContent("hotels");
  const sections = (page?.sections || {}) as any;

  return (
    <>
      <ContentHero eyebrow="Hotels" title={page?.heroTitle || ""} text={page?.heroText || ""} stats={[{ label: "Stay types", value: "Resorts, city hotels, boutique stays" }, { label: "Support", value: "Bookings matched to the trip" }]} />
      <FeatureGrid eyebrow="Why Travel Wave" title="Why book hotels with Travel Wave" items={sections.reasons || []} />
      <FeatureGrid eyebrow="Stay Types" title="Types of hotel stays" items={sections.serviceTypes || []} />
      <section className="section-space">
        <div className="container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h2 className="text-3xl font-semibold">Featured destinations</h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              Showcase destinations for hotel demand while keeping the content easy to expand from the admin area.
            </p>
            <RouteChips routes={sections.featuredDestinations || []} />
          </div>
          <InquiryForm source="hotels" serviceType="Hotel Booking Request" title="Request hotel booking support" />
        </div>
      </section>
      <FaqSection items={sections.faqs || []} />
      <SplitCta title={sections.finalCta?.title || ""} text={sections.finalCta?.text || ""} button={{ label: "Request a Stay", href: "/contact" }} image="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80" />
    </>
  );
}
