import Image from "next/image";
import { InquiryForm } from "@/components/forms/inquiry-form";
import {
  ContentHero,
  FaqSection,
  FeatureGrid,
  SimpleListCard,
  SplitCta
} from "@/components/sections/content-sections";
import { Card } from "@/components/ui/card";
import { getDestinationOr404 } from "@/lib/cms/queries";

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = await getDestinationOr404(slug);

  return (
    <>
      <ContentHero
        eyebrow="Domestic Destination"
        title={destination.heroTitle}
        text={destination.heroText}
        stats={[
          { label: "Region", value: destination.region },
          { label: "Ideal for", value: "Families, couples, groups" }
        ]}
      />

      <section className="section-space">
        <div className="container grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <Card>
            <h2 className="text-2xl font-semibold">Destination overview</h2>
            <p className="mt-5 text-sm leading-8 text-[var(--muted)]">{destination.overview}</p>
          </Card>
          <SimpleListCard title="Highlights" items={destination.highlights as string[]} />
        </div>
      </section>

      <FeatureGrid
        eyebrow="Packages"
        title="Available packages"
        items={(destination.packages as Array<{ title: string; duration: string; price: string; description: string }>).map((item) => ({
          title: `${item.title} • ${item.price}`,
          description: `${item.duration}. ${item.description}`
        }))}
      />

      <section className="section-space">
        <div className="container grid gap-6 lg:grid-cols-2">
          <SimpleListCard title="Included" items={destination.includedItems as string[]} />
          <SimpleListCard title="Excluded" items={destination.excludedItems as string[]} />
        </div>
      </section>

      <FeatureGrid
        eyebrow="Itinerary"
        title="Suggested itinerary"
        items={(destination.itinerary as string[]).map((item) => ({ title: item, description: "This structure is editable from the dashboard for each destination." }))}
        columns={2}
      />

      <section className="section-space">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--primary-strong)]">Gallery</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Destination gallery</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {(destination.gallery as Array<{ image: string; title: string }>).map((item) => (
              <Card key={item.title} className="overflow-hidden p-0">
                <div className="relative h-72">
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                </div>
                <div className="p-5 text-sm font-medium">{item.title}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={destination.faqs as Array<{ question: string; answer: string }>} />

      <section className="section-space">
        <div className="container">
          <InquiryForm
            source={`destination-${destination.slug}`}
            serviceType="Domestic Trip Inquiry"
            destination={destination.name}
            title={`Book ${destination.name}`}
            description="Share your dates, traveler count, and preferred travel style to receive package suggestions."
          />
        </div>
      </section>

      <SplitCta
        title={destination.ctaTitle}
        text={destination.ctaText}
        button={{ label: "Request Booking", href: "/contact" }}
        secondary={{ label: "View All Destinations", href: "/domestic-tourism" }}
        image="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
      />
    </>
  );
}
