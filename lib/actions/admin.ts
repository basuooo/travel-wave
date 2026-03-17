"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createAdminSession, destroyAdminSession } from "@/lib/auth/session";
import { adminLoginSchema } from "@/lib/validators/forms";

function parseJsonArray(value: FormDataEntryValue | null) {
  if (!value) return [];
  const raw = String(value).trim();
  if (!raw) return [];
  return JSON.parse(raw);
}

function parseJsonObject(value: FormDataEntryValue | null) {
  if (!value) return {};
  const raw = String(value).trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

export async function loginAdmin(_: unknown, formData: FormData) {
  const parsed = adminLoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password")
  });

  if (!parsed.success) {
    return { error: "Enter a valid email and password." };
  }

  const matchesEmail = parsed.data.email === process.env.ADMIN_EMAIL;
  const matchesPassword = parsed.data.password === process.env.ADMIN_PASSWORD;

  if (!matchesEmail || !matchesPassword) {
    return { error: "Incorrect admin credentials." };
  }

  await createAdminSession();
  redirect("/admin/dashboard");
}

export async function logoutAdmin() {
  await destroyAdminSession();
  redirect("/admin/login");
}

export async function upsertPageContent(formData: FormData) {
  const slug = String(formData.get("slug") || "");
  const sections = parseJsonObject(formData.get("sections"));
  const existingHero = typeof sections.hero === "object" && sections.hero ? sections.hero : {};

  const heroSection =
    slug === "home"
      ? {
          ...existingHero,
          badge: String(formData.get("heroBadge") || ""),
          title: String(formData.get("heroTitle") || ""),
          subtitle: String(formData.get("heroText") || ""),
          primaryLabel: String(formData.get("heroPrimary") || ""),
          primaryHref: String(formData.get("heroPrimaryHref") || ""),
          secondaryLabel: String(formData.get("heroSecondary") || ""),
          secondaryHref: String(formData.get("heroSecondaryHref") || ""),
          backgroundImage: String(formData.get("heroBackgroundImage") || ""),
          overlayOpacity: Number(formData.get("heroOverlayOpacity") || 58)
        }
      : existingHero;

  const mergedSections = slug === "home" ? { ...sections, hero: heroSection } : sections;

  await prisma.pageContent.upsert({
    where: { slug },
    create: {
      slug,
      title: String(formData.get("title") || ""),
      subtitle: String(formData.get("subtitle") || ""),
      heroTitle: String(formData.get("heroTitle") || ""),
      heroText: String(formData.get("heroText") || ""),
      heroPrimary: String(formData.get("heroPrimary") || ""),
      heroSecondary: String(formData.get("heroSecondary") || ""),
      sections: mergedSections
    },
    update: {
      title: String(formData.get("title") || ""),
      subtitle: String(formData.get("subtitle") || ""),
      heroTitle: String(formData.get("heroTitle") || ""),
      heroText: String(formData.get("heroText") || ""),
      heroPrimary: String(formData.get("heroPrimary") || ""),
      heroSecondary: String(formData.get("heroSecondary") || ""),
      sections: mergedSections
    }
  });

  redirect(`/admin/dashboard/pages/${slug}?saved=1`);
}

export async function upsertVisaCountry(formData: FormData) {
  const id = String(formData.get("id") || "");
  const payload = {
    slug: String(formData.get("slug") || ""),
    countryName: String(formData.get("countryName") || ""),
    categorySlug: String(formData.get("categorySlug") || ""),
    categoryName: String(formData.get("categoryName") || ""),
    excerpt: String(formData.get("excerpt") || ""),
    heroTitle: String(formData.get("heroTitle") || ""),
    heroText: String(formData.get("heroText") || ""),
    overview: String(formData.get("overview") || ""),
    highlights: parseJsonArray(formData.get("highlights")),
    requiredDocuments: parseJsonArray(formData.get("requiredDocuments")),
    steps: parseJsonArray(formData.get("steps")),
    services: parseJsonArray(formData.get("services")),
    processingTime: String(formData.get("processingTime") || ""),
    fees: String(formData.get("fees") || ""),
    faqs: parseJsonArray(formData.get("faqs")),
    ctaTitle: String(formData.get("ctaTitle") || ""),
    ctaText: String(formData.get("ctaText") || ""),
    metaTitle: String(formData.get("metaTitle") || ""),
    metaDescription: String(formData.get("metaDescription") || ""),
    featured: String(formData.get("featured") || "") === "on",
    sortOrder: Number(formData.get("sortOrder") || 0)
  };

  if (id) {
    await prisma.visaCountry.update({ where: { id }, data: payload });
  } else {
    await prisma.visaCountry.create({ data: payload });
  }

  redirect("/admin/dashboard/visas?saved=1");
}

export async function deleteVisaCountry(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (id) {
    await prisma.visaCountry.delete({ where: { id } });
  }
  redirect("/admin/dashboard/visas?deleted=1");
}

export async function upsertDestination(formData: FormData) {
  const id = String(formData.get("id") || "");
  const payload = {
    slug: String(formData.get("slug") || ""),
    name: String(formData.get("name") || ""),
    region: String(formData.get("region") || ""),
    excerpt: String(formData.get("excerpt") || ""),
    heroTitle: String(formData.get("heroTitle") || ""),
    heroText: String(formData.get("heroText") || ""),
    overview: String(formData.get("overview") || ""),
    highlights: parseJsonArray(formData.get("highlights")),
    packages: parseJsonArray(formData.get("packages")),
    includedItems: parseJsonArray(formData.get("includedItems")),
    excludedItems: parseJsonArray(formData.get("excludedItems")),
    itinerary: parseJsonArray(formData.get("itinerary")),
    gallery: parseJsonArray(formData.get("gallery")),
    faqs: parseJsonArray(formData.get("faqs")),
    ctaTitle: String(formData.get("ctaTitle") || ""),
    ctaText: String(formData.get("ctaText") || ""),
    featured: String(formData.get("featured") || "") === "on",
    sortOrder: Number(formData.get("sortOrder") || 0)
  };

  if (id) {
    await prisma.destination.update({ where: { id }, data: payload });
  } else {
    await prisma.destination.create({ data: payload });
  }

  redirect("/admin/dashboard/destinations?saved=1");
}

export async function deleteDestination(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (id) {
    await prisma.destination.delete({ where: { id } });
  }
  redirect("/admin/dashboard/destinations?deleted=1");
}

export async function upsertBlogPost(formData: FormData) {
  const id = String(formData.get("id") || "");
  const payload = {
    slug: String(formData.get("slug") || ""),
    title: String(formData.get("title") || ""),
    excerpt: String(formData.get("excerpt") || ""),
    coverImage: String(formData.get("coverImage") || ""),
    category: String(formData.get("category") || ""),
    publishedAt: new Date(String(formData.get("publishedAt") || new Date().toISOString())),
    authorName: String(formData.get("authorName") || ""),
    readTime: String(formData.get("readTime") || ""),
    content: parseJsonArray(formData.get("content")),
    featured: String(formData.get("featured") || "") === "on"
  };

  if (id) {
    await prisma.blogPost.update({ where: { id }, data: payload });
  } else {
    await prisma.blogPost.create({ data: payload });
  }

  redirect("/admin/dashboard/blog?saved=1");
}

export async function deleteBlogPost(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (id) {
    await prisma.blogPost.delete({ where: { id } });
  }
  redirect("/admin/dashboard/blog?deleted=1");
}

export async function upsertTestimonial(formData: FormData) {
  const id = String(formData.get("id") || "");
  const payload = {
    name: String(formData.get("name") || ""),
    role: String(formData.get("role") || ""),
    quote: String(formData.get("quote") || ""),
    location: String(formData.get("location") || ""),
    rating: Number(formData.get("rating") || 5),
    sortOrder: Number(formData.get("sortOrder") || 0)
  };

  if (id) {
    await prisma.testimonial.update({ where: { id }, data: payload });
  } else {
    await prisma.testimonial.create({ data: payload });
  }

  redirect("/admin/dashboard/testimonials?saved=1");
}

export async function deleteTestimonial(formData: FormData) {
  const id = String(formData.get("id") || "");
  if (id) {
    await prisma.testimonial.delete({ where: { id } });
  }
  redirect("/admin/dashboard/testimonials?deleted=1");
}
