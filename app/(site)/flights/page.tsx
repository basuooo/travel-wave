import { InquiryForm } from "@/components/forms/inquiry-form";
import { ContentHero, FaqSection, FeatureGrid, RouteChips, SplitCta } from "@/components/sections/content-sections";
import { getPageContent } from "@/lib/cms/queries";

export default async function FlightsPage() {
  const page = await getPageContent("flights");
  const sections = (page?.sections || {}) as any;

  return (
    <>
      <ContentHero eyebrow="Flights" title={page?.heroTitle || ""} text={page?.heroText || ""} stats={[{ label: "Service focus", value: "International and domestic routes" }, { label: "Planning support", value: "Reservations, timing, route advice" }]} />
      <FeatureGrid eyebrow="Why book with us" title="Why book flights with Travel Wave" items={sections.reasons || []} />
      <FeatureGrid eyebrow="Booking Services" title="Types of flight booking services" items={sections.serviceTypes || []} />
      <section className="section-space">
        <div className="container grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h2 className="text-3xl font-semibold">Popular routes</h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              Suggested routes demonstrate how route-based content can be edited later through the content layer.
            </p>
            <RouteChips routes={sections.routes || []} />
          </div>
          <InquiryForm source="flights" serviceType="Flight Booking Request" title="Request flight booking support" />
        </div>
      </section>
      <FaqSection items={sections.faqs || []} />
      <SplitCta title={sections.finalCta?.title || ""} text={sections.finalCta?.text || ""} button={{ label: "Request a Flight", href: "/contact" }} image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80" />
    </>
  );
}
