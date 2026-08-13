import { prisma } from "@/lib/db";

export async function getDashboardStats() {
  const [
    films,
    events,
    articles,
    people,
    venues,
    upcomingScreenings,
    scheduledArticles,
    drafts,
    review,
    recent,
  ] = await Promise.all([
    prisma.film.count(),
    prisma.event.count(),
    prisma.article.count(),
    prisma.person.count(),
    prisma.venue.count(),
    prisma.screening.count({
      where: { status: "SCHEDULED", date: { gte: new Date() } },
    }),
    prisma.article.count({ where: { status: "SCHEDULED" } }),
    prisma.article.findMany({
      where: { status: "DRAFT" },
      orderBy: { updatedAt: "desc" },
      take: 5,
    }),
    prisma.article.findMany({
      where: { status: "IN_REVIEW" },
      orderBy: { updatedAt: "desc" },
      take: 5,
    }),
    prisma.film.findMany({
      orderBy: { updatedAt: "desc" },
      take: 5,
      select: { id: true, title: true, status: true, updatedAt: true },
    }),
  ]);

  return {
    films,
    events,
    articles,
    people,
    venues,
    upcomingScreenings,
    scheduledArticles,
    drafts,
    review,
    recent,
  };
}

export function getEditions() {
  return prisma.festivalEdition.findMany({ orderBy: { year: "desc" } });
}

export function getAdminFilms() {
  return prisma.film.findMany({
    include: { festivalEdition: true },
    orderBy: { updatedAt: "desc" },
  });
}

export function getAdminEvents() {
  return prisma.event.findMany({
    include: { venue: true, festivalEdition: true },
    orderBy: { updatedAt: "desc" },
  });
}

export function getAdminArticles() {
  return prisma.article.findMany({
    include: { author: true, festivalEdition: true },
    orderBy: { updatedAt: "desc" },
  });
}

export function getAdminPeople() {
  return prisma.person.findMany({ orderBy: { name: "asc" } });
}

export function getAdminVenues() {
  return prisma.venue.findMany({ orderBy: { name: "asc" } });
}

export function getAdminScreenings() {
  return prisma.screening.findMany({
    include: { film: true, venue: true },
    orderBy: [{ date: "asc" }, { startTime: "asc" }],
  });
}

export function getAdminSponsors() {
  return prisma.sponsor.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
}

export { listCategories as getCategories } from "@/lib/categories";
