import { InquiryForm } from "@/components/forms/inquiry-form";
import { ContentHero, FaqSection } from "@/components/sections/content-sections";
import { Card } from "@/components/ui/card";
import { getPageContent } from "@/lib/cms/queries";

export default async function ContactPage() {
  const page = await getPageContent("contact");
  const sections = (page?.sections || {}) as any;

  return (
    <>
      <ContentHero eyebrow="Contact Us" title={page?.heroTitle || ""} text={page?.heroText || ""} stats={[{ label: "Response time", value: "Within one business day" }, { label: "Support area", value: "Visas, holidays, flights, hotels" }]} />
      <section className="section-space">
        <div className="container grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-6">
            {(sections.contactCards || []).map((item: any) => (
              <Card key={item.title}>
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
              </Card>
            ))}
            <Card className="min-h-72">
              <h2 className="text-xl font-semibold">Map placeholder</h2>
              <div className="mt-5 flex min-h-52 items-center justify-center rounded-[24px] bg-[linear-gradient(135deg,#dcefe8_0%,#f8e7d6_100%)] text-sm text-[var(--muted)]">
                Interactive map area for future office location embed
              </div>
            </Card>
          </div>
          <InquiryForm source="contact" title="Contact Travel Wave" description="Ask about visas, domestic tourism, flights, hotels, or custom travel packages." />
        </div>
      </section>
      <FaqSection items={sections.quickHelp || []} />
    </>
  );
}
