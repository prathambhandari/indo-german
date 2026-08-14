import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { publicStatusFilter } from "@/lib/publish";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, changeFrequency: "daily" },
    { path: "/films", priority: 0.9, changeFrequency: "weekly" },
    { path: "/schedule", priority: 0.9, changeFrequency: "daily" },
    { path: "/events", priority: 0.8, changeFrequency: "weekly" },
    { path: "/articles", priority: 0.7, changeFrequency: "weekly" },
    { path: "/people", priority: 0.6, changeFrequency: "weekly" },
    { path: "/venues", priority: 0.5, changeFrequency: "monthly" },
    { path: "/about", priority: 0.4, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.3, changeFrequency: "yearly" },
    { path: "/press", priority: 0.4, changeFrequency: "monthly" },
  ];
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  try {
    const [films, events, articles, people, venues] = await Promise.all([
      prisma.film.findMany({ where: publicStatusFilter(), select: { slug: true, updatedAt: true } }),
      prisma.event.findMany({ where: publicStatusFilter(), select: { slug: true, updatedAt: true } }),
      prisma.article.findMany({ where: publicStatusFilter(), select: { slug: true, updatedAt: true } }),
      prisma.person.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
      prisma.venue.findMany({ select: { slug: true, updatedAt: true } }),
    ]);
    return [
      ...entries,
      ...films.map((item) => ({ url: `${base}/films/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "weekly" as const, priority: 0.8 })),
      ...events.map((item) => ({ url: `${base}/events/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "weekly" as const, priority: 0.7 })),
      ...articles.map((item) => ({ url: `${base}/articles/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "weekly" as const, priority: 0.6 })),
      ...people.map((item) => ({ url: `${base}/people/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "monthly" as const, priority: 0.5 })),
      ...venues.map((item) => ({ url: `${base}/venues/${item.slug}`, lastModified: item.updatedAt, changeFrequency: "monthly" as const, priority: 0.4 })),
    ];
  } catch {
    return entries;
  }
}
