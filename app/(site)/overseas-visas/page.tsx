import { ContentHero, DestinationCards, FeatureGrid, SplitCta } from "@/components/sections/content-sections";
import { getAllVisaCountries } from "@/lib/cms/queries";
import { siteConfig } from "@/lib/site-config";

export default async function OverseasVisasPage() {
  const visas = await getAllVisaCountries();

  return (
    <>
      <ContentHero
        eyebrow="Overseas Visas"
        title="Visa support for high-demand destinations across Europe, the Gulf, Asia, and beyond."
        text="Browse countries by region, explore practical visa information, and send an inquiry for tailored guidance from Travel Wave."
        stats={[
          { label: "Visa destinations", value: String(visas.length) },
          { label: "Regional categories", value: String(siteConfig.visaMenu.length) }
        ]}
      />
      <FeatureGrid
        eyebrow="Visa Categories"
        title="Explore visa categories"
        items={siteConfig.visaMenu.map((item) => ({
          title: item.title,
          description: item.countries.join(", "),
          href: `/overseas-visas/${item.slug}`
        }))}
        columns={4}
      />
      <DestinationCards
        eyebrow="Countries"
        title="Browse countries"
        text="Each country can be expanded with final business content and maintained later through the admin dashboard."
        items={visas.map((item) => ({ ...item, href: `/overseas-visas/${item.categorySlug}/${item.slug}` }))}
        basePath="/overseas-visas"
      />
      <SplitCta
        title="Need help choosing the right visa route?"
        text="Our team can advise on destination fit, expected requirements, and how to prepare before you commit."
        button={{ label: "Contact Travel Wave", href: "/contact" }}
        image="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=80"
      />
    </>
  );
}
