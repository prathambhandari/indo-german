import { NavLink } from "@/components/public/nav-link";
import { filmCategoryLabels } from "@/lib/labels";
import { getPublicFilms } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";
import { EmptyState, FilterChip, PageIntro } from "@/components/public/page-intro";
import { MediaFrame } from "@/components/public/media-frame";

export const metadata = pageMetadata({
  title: "Films",
  description: "Features, documentaries, shorts, and animations screening at Indo-German Film Week.",
  path: "/films",
});

export default async function FilmsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const films = await getPublicFilms();
  const filtered = category ? films.filter((film) => film.category === category) : films;
  const categories = Array.from(new Set(films.map((film) => film.category)));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Programme" title="Films" description="Features, documentaries, shorts, and more from this edition." />
      <div className="flex flex-wrap gap-2">
        <FilterChip href="/films" active={!category}>
          All
        </FilterChip>
        {categories.map((item) => (
          <FilterChip key={item} href={`/films?category=${item}`} active={category === item}>
            {filmCategoryLabels[item]}
          </FilterChip>
        ))}
      </div>
      {filtered.length ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((film) => (
            <NavLink key={film.id} href={`/films/${film.slug}`} className="group">
              <MediaFrame src={film.poster} alt={film.title} className="aspect-2/3 rounded-xl" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" transitionName={`film-${film.slug}`} />
              <p className="mt-3 text-xs text-muted-foreground">{filmCategoryLabels[film.category]}</p>
              <h2 className="mt-1 text-xl font-semibold group-hover:underline">{film.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {film.director}
                {film.year ? ` · ${film.year}` : ""}
                {film.runtime ? ` · ${film.runtime} min` : ""}
              </p>
            </NavLink>
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <EmptyState title="No films in this category yet." />
        </div>
      )}
    </div>
  );
}
