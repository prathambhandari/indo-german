import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slug";

export const defaultCategories = [
  { name: "News", slug: "news" },
  { name: "Announcement", slug: "announcement" },
  { name: "Interview", slug: "interview" },
  { name: "Festival Update", slug: "festival-update" },
  { name: "Director Spotlight", slug: "director-spotlight" },
  { name: "Film Spotlight", slug: "film-spotlight" },
  { name: "Press Release", slug: "press-release" },
  { name: "Recap", slug: "recap" },
] as const;

const legacyCategorySlugs: Record<string, string> = {
  NEWS: "news",
  ANNOUNCEMENT: "announcement",
  INTERVIEW: "interview",
  FESTIVAL_UPDATE: "festival-update",
  DIRECTOR_SPOTLIGHT: "director-spotlight",
  FILM_SPOTLIGHT: "film-spotlight",
  PRESS_RELEASE: "press-release",
  RECAP: "recap",
};

export async function listCategories() {
  const existing = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  if (!existing.length) {
    await prisma.category.createMany({
      data: defaultCategories.map((item, index) => ({
        name: item.name,
        slug: item.slug,
        sortOrder: index + 1,
      })),
    });
  }

  const leftover = await prisma.article.findFirst({
    where: { category: { in: Object.keys(legacyCategorySlugs) } },
    select: { id: true },
  });
  if (leftover) {
    await Promise.all(
      Object.entries(legacyCategorySlugs).map(([from, to]) =>
        prisma.article.updateMany({ where: { category: from }, data: { category: to } }),
      ),
    );
  }

  return existing.length
    ? existing
    : prisma.category.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
}

export function normalizeCategorySlug(value?: string | null) {
  if (!value) return "";
  return slugify(value.replaceAll("_", "-"));
}

export function categoryLabel(
  value: string,
  categories: { slug: string; name: string }[],
) {
  const slug = normalizeCategorySlug(value);
  return (
    categories.find((item) => item.slug === value || item.slug === slug)?.name ??
    value.replaceAll("_", " ").replaceAll("-", " ")
  );
}
