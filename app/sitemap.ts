import type { MetadataRoute } from "next";
import { getAllDestinations, getAllVisaCountries, getBlogPosts } from "@/lib/cms/queries";
import { siteConfig } from "@/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [visas, destinations, posts] = await Promise.all([getAllVisaCountries(), getAllDestinations(), getBlogPosts()]);

  const staticRoutes = ["", "/overseas-visas", "/domestic-tourism", "/flights", "/hotels", "/about", "/blog", "/contact"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: new Date()
    })),
    ...visas.map((item) => ({
      url: `${siteConfig.url}/overseas-visas/${item.categorySlug}/${item.slug}`,
      lastModified: "updatedAt" in item ? new Date(item.updatedAt) : new Date()
    })),
    ...destinations.map((item) => ({
      url: `${siteConfig.url}/domestic-tourism/${item.slug}`,
      lastModified: "updatedAt" in item ? new Date(item.updatedAt) : new Date()
    })),
    ...posts.map((item) => ({
      url: `${siteConfig.url}/blog/${item.slug}`,
      lastModified: "updatedAt" in item ? new Date(item.updatedAt) : new Date()
    }))
  ];
}
