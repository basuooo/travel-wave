import { notFound } from "next/navigation";
import { ContentHero, DestinationCards } from "@/components/sections/content-sections";
import { getVisaByCategory } from "@/lib/cms/queries";
import { siteConfig } from "@/lib/site-config";

export default async function VisaCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const menu = siteConfig.visaMenu.find((item) => item.slug === category);
  if (!menu) notFound();

  const visas = await getVisaByCategory(category);

  return (
    <>
      <ContentHero
        eyebrow="Visa Category"
        title={`${menu.title} visa services`}
        text={`Explore ${menu.title.toLowerCase()} destinations with structured visa support, clear requirements, and premium travel planning guidance from Travel Wave.`}
        stats={[
          { label: "Countries in this category", value: String(visas.length) },
          { label: "Popular destinations", value: menu.countries.slice(0, 3).join(", ") }
        ]}
      />
      <DestinationCards
        eyebrow={menu.title}
        title={`${menu.title} countries`}
        text="Select a country page to view the template structure, FAQs, and inquiry section."
        items={visas.map((item) => ({ ...item, href: `/overseas-visas/${category}/${item.slug}` }))}
        basePath={`/overseas-visas/${category}`}
      />
    </>
  );
}
