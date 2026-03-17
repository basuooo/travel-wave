import { InquiryForm } from "@/components/forms/inquiry-form";
import {
  ContentHero,
  FaqSection,
  FeatureGrid,
  InfoColumns,
  SimpleListCard,
  SplitCta,
  StatStrip
} from "@/components/sections/content-sections";
import { getVisaOr404 } from "@/lib/cms/queries";

export default async function VisaCountryPage({ params }: { params: Promise<{ category: string; country: string }> }) {
  const { country } = await params;
  const visa = await getVisaOr404(country);

  return (
    <>
      <ContentHero
        eyebrow={visa.categoryName}
        title={visa.heroTitle}
        text={visa.heroText}
        stats={[
          { label: "Category", value: visa.categoryName },
          { label: "Travel use", value: "Tourism, family visit, short business" }
        ]}
      />
      <InfoColumns
        title={`${visa.countryName} visa overview`}
        leftTitle="Overview"
        leftContent={<p>{visa.overview}</p>}
        rightTitle="Processing and fees"
        rightContent={
          <>
            <p>{visa.processingTime}</p>
            <p>{visa.fees}</p>
          </>
        }
      />
      <section className="section-space">
        <div className="container grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <SimpleListCard title="Visa highlights and benefits" items={visa.highlights as string[]} />
          <SimpleListCard title="Required documents" items={visa.requiredDocuments as string[]} />
        </div>
      </section>
      <FeatureGrid
        eyebrow="Application Process"
        title="How Travel Wave helps you prepare"
        items={(visa.steps as string[]).map((step) => ({ title: step, description: "Structured support to keep your application organized and clear." }))}
        columns={2}
      />
      <section className="section-space">
        <div className="container grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <SimpleListCard title="Travel Wave services for this visa" items={visa.services as string[]} />
          <div className="space-y-6">
            <StatStrip
              items={[
                { label: "Processing Time", value: visa.processingTime, icon: "clock" },
                { label: "Destination", value: visa.countryName, icon: "map" }
              ]}
            />
            <InquiryForm
              source={`visa-${visa.slug}`}
              serviceType="Visa Inquiry"
              destination={visa.countryName}
              title={`Ask about ${visa.countryName} visa support`}
              description="Share your travel purpose, dates, and traveler details. We will guide the best next step."
            />
          </div>
        </div>
      </section>
      <FaqSection items={visa.faqs as Array<{ question: string; answer: string }>} />
      <SplitCta
        title={visa.ctaTitle}
        text={visa.ctaText}
        button={{ label: "Submit Visa Inquiry", href: "/contact" }}
        secondary={{ label: "View All Visas", href: "/overseas-visas" }}
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
      />
    </>
  );
}
