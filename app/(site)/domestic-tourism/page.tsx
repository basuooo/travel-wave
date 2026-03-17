import { ContentHero, DestinationCards, FeatureGrid, SplitCta } from "@/components/sections/content-sections";
import { getAllDestinations } from "@/lib/cms/queries";

export default async function DomesticTourismPage() {
  const destinations = await getAllDestinations();

  return (
    <>
      <ContentHero
        eyebrow="Domestic Tourism"
        title="Premium domestic tourism inside Egypt, built around comfort, pacing, and local insight."
        text="Explore beach holidays, diving escapes, cultural journeys, and family-friendly stays with destination pages ready for future expansion."
        stats={[
          { label: "Destinations", value: String(destinations.length) },
          { label: "Trip styles", value: "Resort, diving, culture, family" }
        ]}
      />
      <FeatureGrid
        eyebrow="Why book domestic trips with Travel Wave"
        title="A more polished way to plan local holidays"
        items={[
          { title: "Destination-matched packages", description: "Options shaped around beach, culture, family, and premium stay preferences." },
          { title: "Flexible planning", description: "Weekend breaks, long holidays, honeymoon travel, and custom add-ons." },
          { title: "Integrated support", description: "Accommodation, transfers, optional flights, and activity planning in one place." }
        ]}
      />
      <DestinationCards
        eyebrow="Destinations"
        title="Explore Egyptian destinations"
        text="Use the dashboard to expand package depth, itineraries, FAQs, and seasonal offers over time."
        items={destinations}
        basePath="/domestic-tourism"
      />
      <SplitCta
        title="Need a domestic package tailored to your travel style?"
        text="From short Red Sea breaks to culture-led journeys, our team can recommend the best fit."
        button={{ label: "Request a Domestic Trip", href: "/contact" }}
        image="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80"
      />
    </>
  );
}
