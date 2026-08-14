import { cache } from "react";
import { prisma } from "@/lib/db";
import { publicStatusFilter } from "@/lib/publish";

const fallbackSettings = {
  id: "default",
  festivalName: "Indo-German Film Week",
  festivalTagline: "Stories that connect India and Germany through cinema.",
  logo: "",
  favicon: "",
  contactEmail: "press@igfw.org",
  contactPhone: "",
  address: "",
  instagram: "",
  twitter: "",
  facebook: "",
  youtube: "",
  defaultSeoTitle: "Indo-German Film Week",
  defaultSeoDescription: "A festival of Indian and German cinema.",
  defaultOgImage: "",
  footerText: "Indo-German Film Week",
  newsletterUrl: "",
  ctaLabel: "View Schedule",
  ctaUrl: "/schedule",
};

export const getSettings = cache(async () => {
  try {
    return (
      (await prisma.siteSetting.findUnique({ where: { id: "default" } })) ??
      (await prisma.siteSetting.create({ data: { id: "default" } }))
    );
  } catch {
    return fallbackSettings;
  }
});

export async function getNavigation(location: "HEADER" | "FOOTER") {
  try {
    const items = await prisma.navigationItem.findMany({
      where: { location, published: true },
      orderBy: { sortOrder: "asc" },
    });
    if (items.length) return items;
  } catch {
    // Fall through to the built-in public nav when the database is unavailable at build time.
  }
  return location === "HEADER"
    ? [
        { id: "home", label: "Home", href: "/" },
        { id: "films", label: "Films", href: "/films" },
        { id: "schedule", label: "Schedule", href: "/schedule" },
        { id: "events", label: "Events", href: "/events" },
        { id: "articles", label: "Articles", href: "/articles" },
        { id: "people", label: "Guests", href: "/people" },
        { id: "about", label: "About", href: "/about" },
        { id: "contact", label: "Contact", href: "/contact" },
      ]
    : [
        { id: "films", label: "Films", href: "/films" },
        { id: "schedule", label: "Schedule", href: "/schedule" },
        { id: "press", label: "Press", href: "/press" },
        { id: "contact", label: "Contact", href: "/contact" },
      ];
}

export async function getActiveHeroes() {
  const now = new Date();
  return prisma.homepageHero.findMany({
    where: {
      active: true,
      OR: [{ activeFrom: null }, { activeFrom: { lte: now } }],
      AND: [{ OR: [{ activeUntil: null }, { activeUntil: { gte: now } }] }],
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}

export async function getCurrentEdition() {
  return prisma.festivalEdition.findFirst({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { year: "desc" }],
  });
}

export async function getPublicFilms() {
  return prisma.film.findMany({
    where: publicStatusFilter(),
    include: { festivalEdition: true, screenings: { include: { venue: true } } },
    orderBy: [{ featured: "desc" }, { title: "asc" }],
  });
}

export async function getPublicFilm(slug: string) {
  const film = await prisma.film.findUnique({
    where: { slug },
    include: {
      festivalEdition: true,
      screenings: { include: { venue: true }, orderBy: { date: "asc" } },
      people: { include: { person: true } },
    },
  });
  if (!film || !isVisible(film)) return null;
  return film;
}

export async function getPublicEvents() {
  return prisma.event.findMany({
    where: publicStatusFilter(),
    include: { venue: true, festivalEdition: true, people: { include: { person: true } } },
    orderBy: [{ startDate: "asc" }, { startTime: "asc" }],
  });
}

export async function getPublicEvent(slug: string) {
  const event = await prisma.event.findUnique({
    where: { slug },
    include: {
      venue: true,
      festivalEdition: true,
      people: { include: { person: true } },
    },
  });
  if (!event || !isVisible(event)) return null;
  return event;
}

export async function getPublicArticles() {
  return prisma.article.findMany({
    where: publicStatusFilter(),
    include: { author: true, festivalEdition: true },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }, { createdAt: "desc" }],
  });
}

export async function getPublicArticle(slug: string) {
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { author: true, festivalEdition: true },
  });
  if (!article || !isVisible(article)) return null;
  return article;
}

export async function getPublicPeople() {
  return prisma.person.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { name: "asc" }],
  });
}

export async function getPublicPerson(slug: string) {
  const person = await prisma.person.findUnique({
    where: { slug },
    include: {
      events: { include: { event: { include: { venue: true } } } },
      films: { include: { film: true } },
    },
  });
  if (!person || !isVisible(person)) return null;
  return person;
}

export async function getPublicVenues() {
  return prisma.venue.findMany({ orderBy: { name: "asc" } });
}

export async function getPublicVenue(slug: string) {
  return prisma.venue.findUnique({
    where: { slug },
    include: {
      screenings: {
        include: { film: true },
        orderBy: { date: "asc" },
      },
      events: { orderBy: { startDate: "asc" } },
    },
  });
}

export async function getPublicSponsors() {
  return prisma.sponsor.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
}

export async function getScheduleItems() {
  const [screenings, events] = await Promise.all([
    prisma.screening.findMany({
      where: { status: { not: "CANCELLED" }, film: publicStatusFilter() },
      include: { film: true, venue: true },
      orderBy: [{ date: "asc" }, { startTime: "asc" }],
    }),
    prisma.event.findMany({
      where: { ...publicStatusFilter(), eventStatus: { not: "CANCELLED" } },
      include: { venue: true },
      orderBy: [{ startDate: "asc" }, { startTime: "asc" }],
    }),
  ]);

  return [
    ...screenings.map((screening) => ({
      id: screening.id,
      kind: "screening" as const,
      title: screening.film.title,
      href: `/films/${screening.film.slug}`,
      date: screening.date,
      startTime: screening.startTime,
      endTime: screening.endTime,
      venue: screening.venue,
      typeLabel: "Film",
      image: screening.film.poster,
      status: screening.status,
    })),
    ...events.map((event) => ({
      id: event.id,
      kind: "event" as const,
      title: event.title,
      href: `/events/${event.slug}`,
      date: event.startDate,
      startTime: event.startTime,
      endTime: event.endTime,
      venue: event.venue,
      typeLabel: event.eventType,
      image: event.image,
      status: event.eventStatus,
    })),
  ].sort((a, b) => {
    const dateDiff = a.date.getTime() - b.date.getTime();
    if (dateDiff !== 0) return dateDiff;
    return a.startTime.localeCompare(b.startTime);
  });
}

export async function getHomepageData() {
  const [heroes, edition, settings, films, events, articles, people, sponsors, schedule] =
    await Promise.all([
      getActiveHeroes(),
      getCurrentEdition(),
      getSettings(),
      prisma.film.findMany({
        where: publicStatusFilter(),
        orderBy: [{ featured: "desc" }, { updatedAt: "desc" }],
        take: 6,
      }),
      prisma.event.findMany({
        where: publicStatusFilter(),
        include: { venue: true },
        orderBy: [{ featured: "desc" }, { startDate: "asc" }],
        take: 4,
      }),
      prisma.article.findMany({
        where: publicStatusFilter(),
        include: { author: true },
        orderBy: [{ featured: "desc" }, { publishedAt: "desc" }, { createdAt: "desc" }],
        take: 3,
      }),
      prisma.person.findMany({
        where: { status: "PUBLISHED", featured: true },
        orderBy: { name: "asc" },
        take: 6,
      }),
      getPublicSponsors(),
      getScheduleItems(),
    ]);

  return {
    heroes,
    edition,
    settings,
    films,
    events,
    articles,
    people,
    sponsors,
    schedulePreview: schedule.slice(0, 6),
  };
}

function isVisible(item: { status: "DRAFT" | "IN_REVIEW" | "SCHEDULED" | "PUBLISHED" | "ARCHIVED"; scheduledAt?: Date | null }) {
  if (item.status === "PUBLISHED") return true;
  if (item.status === "SCHEDULED" && item.scheduledAt) return item.scheduledAt <= new Date();
  return false;
}

export async function searchPublic(q: string) {
  const query = q.trim();
  if (query.length < 2) {
    return { films: [], events: [], articles: [], people: [], venues: [] };
  }

  const [films, events, articles, people, venues] = await Promise.all([
    prisma.film.findMany({
      where: {
        AND: [
          publicStatusFilter(),
          {
            OR: [
              { title: { contains: query } },
              { director: { contains: query } },
              { shortDescription: { contains: query } },
              { genre: { contains: query } },
            ],
          },
        ],
      },
      take: 8,
      orderBy: { title: "asc" },
    }),
    prisma.event.findMany({
      where: {
        AND: [
          publicStatusFilter(),
          {
            OR: [
              { title: { contains: query } },
              { shortDescription: { contains: query } },
            ],
          },
        ],
      },
      take: 8,
      orderBy: { startDate: "asc" },
    }),
    prisma.article.findMany({
      where: {
        AND: [
          publicStatusFilter(),
          {
            OR: [
              { title: { contains: query } },
              { excerpt: { contains: query } },
            ],
          },
        ],
      },
      take: 8,
      orderBy: { publishedAt: "desc" },
    }),
    prisma.person.findMany({
      where: {
        status: "PUBLISHED",
        OR: [
          { name: { contains: query } },
          { role: { contains: query } },
          { shortBio: { contains: query } },
        ],
      },
      take: 8,
      orderBy: { name: "asc" },
    }),
    prisma.venue.findMany({
      where: {
        OR: [
          { name: { contains: query } },
          { city: { contains: query } },
          { address: { contains: query } },
        ],
      },
      take: 8,
      orderBy: { name: "asc" },
    }),
  ]);

  return { films, events, articles, people, venues };
}
