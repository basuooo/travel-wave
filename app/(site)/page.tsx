import { HeroBanner } from "@/components/sections/hero-banner";
import {
  BlogPreviewSection,
  DestinationCards,
  FeatureGrid,
  SplitCta,
  StepsSection,
  TestimonialsSection
} from "@/components/sections/content-sections";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { getFeaturedDestinations, getFeaturedPosts, getFeaturedVisaCountries, getPageContent, getTestimonials } from "@/lib/cms/queries";

export default async function HomePage() {
  const [page, featuredVisas, destinations, testimonials, posts] = await Promise.all([
    getPageContent("home"),
    getFeaturedVisaCountries(),
    getFeaturedDestinations(),
    getTestimonials(),
    getFeaturedPosts()
  ]);

  const sections = (page?.sections || {}) as any;
  const hero = sections.hero || {};

  return (
    <>
      <HeroBanner
        eyebrow={hero.badge || "Premium tourism planning"}
        title={hero.title || page?.heroTitle || ""}
        text={hero.subtitle || page?.heroText || ""}
        primaryCta={{ label: hero.primaryLabel || page?.heroPrimary || "Start Your Journey", href: hero.primaryHref || "/contact" }}
        secondaryCta={{ label: hero.secondaryLabel || page?.heroSecondary || "Contact Us", href: hero.secondaryHref || "/contact" }}
        image={hero.backgroundImage || "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"}
        overlayOpacity={hero.overlayOpacity ?? 58}
      />

      <FeatureGrid eyebrow="Services" title="Everything travelers need, organized inside one polished travel experience." items={sections.services || []} />

      <DestinationCards
        eyebrow="Popular Visa Destinations"
        title="Popular visa destinations"
        text="Featured destinations showcase how country pages can be expanded over time from the admin dashboard."
        items={featuredVisas.map((item) => ({ ...item, href: `/overseas-visas/${item.categorySlug}/${item.slug}` }))}
        basePath="/overseas-visas"
      />

      <FeatureGrid eyebrow="Visa Categories" title="Browse visa support by travel region." items={(sections.visaCategories || []).map((item: any) => ({ ...item, href: `/overseas-visas/${item.title.toLowerCase().replace(/\s+/g, "-")}` }))} columns={4} />

      <FeatureGrid eyebrow="Why Travel Wave" title="Why travelers choose Travel Wave" items={sections.whyChooseUs || []} columns={3} />

      <StepsSection title="A simple process built around clarity, speed, and confidence." items={sections.howItWorks || []} />

      <DestinationCards
        eyebrow="Domestic Tourism"
        title="Featured destinations inside Egypt"
        text="Beach escapes, marine adventures, and comfortable family breaks planned with better pace and presentation."
        items={destinations}
        basePath="/domestic-tourism"
      />

      <SplitCta
        title={sections.flightsHotelsPromo?.title || ""}
        text={sections.flightsHotelsPromo?.text || ""}
        button={{ label: "Explore Flights", href: "/flights" }}
        secondary={{ label: "Explore Hotels", href: "/hotels" }}
        image="https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80"
      />

      <TestimonialsSection items={testimonials} />
      <BlogPreviewSection posts={posts} />

      <section className="section-space">
        <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--primary-strong)]">Inquiry</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Speak with Travel Wave about visas, flights, hotels, or custom travel packages.</h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              This shared lead form is reusable across the site and stores inquiries in the database for future workflow expansion.
            </p>
          </div>
          <InquiryForm source="home" />
        </div>
      </section>

      <SplitCta
        title={sections.finalCta?.title || ""}
        text={sections.finalCta?.text || ""}
        button={{ label: "Start Your Journey", href: "/contact" }}
        secondary={{ label: "View Visas", href: "/overseas-visas" }}
        image="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1200&q=80"
      />
    </>
  );
}
