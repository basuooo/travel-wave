import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { blogSeed, destinationSeed, pageSeed, testimonialSeed, visaSeed } from "@/lib/data/seed-content";

export async function getPageContent(slug: string) {
  const page = await prisma.pageContent.findUnique({ where: { slug } }).catch(() => null);
  return page ?? pageSeed.find((item) => item.slug === slug) ?? null;
}

export async function getAllVisaCountries() {
  const items = await prisma.visaCountry.findMany({ orderBy: [{ sortOrder: "asc" }, { countryName: "asc" }] }).catch(() => []);
  return items.length ? items : visaSeed;
}

export async function getFeaturedVisaCountries() {
  const items = await prisma.visaCountry.findMany({
    where: { featured: true },
    orderBy: [{ sortOrder: "asc" }, { countryName: "asc" }],
    take: 6
  }).catch(() => []);
  return items.length ? items : visaSeed.filter((item) => item.featured).slice(0, 6);
}

export async function getVisaByCategory(categorySlug: string) {
  const items = await prisma.visaCountry.findMany({
    where: { categorySlug },
    orderBy: [{ sortOrder: "asc" }, { countryName: "asc" }]
  }).catch(() => []);
  return items.length ? items : visaSeed.filter((item) => item.categorySlug === categorySlug);
}

export async function getVisaCountry(slug: string) {
  const visa = await prisma.visaCountry.findUnique({ where: { slug } }).catch(() => null);
  return visa ?? visaSeed.find((item) => item.slug === slug) ?? null;
}

export async function getAllDestinations() {
  const items = await prisma.destination.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }).catch(() => []);
  return items.length ? items : destinationSeed;
}

export async function getFeaturedDestinations() {
  const items = await prisma.destination.findMany({
    where: { featured: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    take: 4
  }).catch(() => []);
  return items.length ? items : destinationSeed.filter((item) => item.featured).slice(0, 4);
}

export async function getDestination(slug: string) {
  const destination = await prisma.destination.findUnique({ where: { slug } }).catch(() => null);
  return destination ?? destinationSeed.find((item) => item.slug === slug) ?? null;
}

export async function getBlogPosts() {
  const items = await prisma.blogPost.findMany({
    orderBy: [{ publishedAt: "desc" }, { title: "asc" }]
  }).catch(() => []);
  return items.length ? items : blogSeed;
}

export async function getFeaturedPosts() {
  const items = await prisma.blogPost.findMany({
    where: { featured: true },
    orderBy: [{ publishedAt: "desc" }],
    take: 3
  }).catch(() => []);
  return items.length ? items : blogSeed.filter((item) => item.featured).slice(0, 3);
}

export async function getBlogPost(slug: string) {
  const post = await prisma.blogPost.findUnique({ where: { slug } }).catch(() => null);
  return post ?? blogSeed.find((item) => item.slug === slug) ?? null;
}

export async function getTestimonials() {
  const items = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => []);
  return items.length ? items : testimonialSeed;
}

export async function getDashboardCounts() {
  const [pages, visas, destinations, posts, testimonials, inquiries] = await Promise.all([
    prisma.pageContent.count().catch(() => 0),
    prisma.visaCountry.count().catch(() => 0),
    prisma.destination.count().catch(() => 0),
    prisma.blogPost.count().catch(() => 0),
    prisma.testimonial.count().catch(() => 0),
    prisma.inquiry.count().catch(() => 0)
  ]);

  return { pages, visas, destinations, posts, testimonials, inquiries };
}

export async function getPageOr404(slug: string) {
  const page = await getPageContent(slug);
  if (!page) notFound();
  return page;
}

export async function getVisaOr404(slug: string) {
  const page = await getVisaCountry(slug);
  if (!page) notFound();
  return page;
}

export async function getDestinationOr404(slug: string) {
  const page = await getDestination(slug);
  if (!page) notFound();
  return page;
}

export async function getBlogOr404(slug: string) {
  const post = await getBlogPost(slug);
  if (!post) notFound();
  return post;
}
