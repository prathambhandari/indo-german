import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, formatTime } from "@/lib/dates";
import { filmCategoryLabels } from "@/lib/labels";
import { excerptFromHtml } from "@/lib/html";
import { getPublicFilm } from "@/lib/queries/public";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/public/json-ld";
import { MediaFrame } from "@/components/public/media-frame";
import { RichHtml } from "@/components/public/rich-html";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const film = await getPublicFilm((await params).slug);
  if (!film) return { title: "Film" };
  return pageMetadata({
    title: film.seoTitle || film.title,
    description: film.seoDescription || film.shortDescription || excerptFromHtml(film.synopsis),
    path: `/films/${film.slug}`,
    image: film.ogImage || film.poster,
  });
}

export default async function FilmDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const film = await getPublicFilm((await params).slug);
  if (!film) notFound();

  return (
    <article className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[280px_1fr]">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Films", path: "/films" },
            { name: film.title, path: `/films/${film.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Movie",
            name: film.title,
            alternateName: film.originalTitle || undefined,
            description: film.seoDescription || film.shortDescription || excerptFromHtml(film.synopsis),
            image: film.poster || undefined,
            director: film.director ? { "@type": "Person", name: film.director } : undefined,
            dateCreated: film.year ? String(film.year) : undefined,
            duration: film.runtime ? `PT${film.runtime}M` : undefined,
            countryOfOrigin: film.country || undefined,
            genre: film.genre || undefined,
            trailer: film.trailerUrl || undefined,
            url: absoluteUrl(`/films/${film.slug}`),
          },
        ]}
      />
      <MediaFrame src={film.poster} alt={film.title} className="aspect-2/3 rounded-xl" priority sizes="280px" transitionName={`film-${film.slug}`} />
      <div>
        <p className="text-sm text-muted-foreground">{filmCategoryLabels[film.category]}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{film.title}</h1>
        {film.originalTitle ? <p className="mt-1 text-muted-foreground">{film.originalTitle}</p> : null}
        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          {film.director ? <div><dt className="text-muted-foreground">Director</dt><dd>{film.director}</dd></div> : null}
          {film.year ? <div><dt className="text-muted-foreground">Year</dt><dd>{film.year}</dd></div> : null}
          {film.runtime ? <div><dt className="text-muted-foreground">Runtime</dt><dd>{film.runtime} min</dd></div> : null}
          {film.country ? <div><dt className="text-muted-foreground">Country</dt><dd>{film.country}</dd></div> : null}
          {film.language ? <div><dt className="text-muted-foreground">Language</dt><dd>{film.language}</dd></div> : null}
          {film.genre ? <div><dt className="text-muted-foreground">Genre</dt><dd>{film.genre}</dd></div> : null}
        </dl>
        <RichHtml html={film.synopsis || film.shortDescription} className="mt-8" />
        {film.cast ? <p className="mt-4 text-sm"><span className="text-muted-foreground">Cast · </span>{film.cast}</p> : null}
        {film.awards ? <p className="mt-2 text-sm">{film.awards}</p> : null}
        {film.trailerUrl ? (
          <p className="mt-4">
            <a href={film.trailerUrl} className="text-sm underline underline-offset-4" target="_blank" rel="noreferrer">
              Watch trailer
            </a>
          </p>
        ) : null}
        {film.people.length ? (
          <div className="mt-8">
            <h2 className="text-xl font-semibold">Guests</h2>
            <ul className="mt-3 space-y-2">
              {film.people.map((link) => (
                <li key={link.id}>
                  <Link href={`/people/${link.person.slug}`} className="hover:underline">
                    {link.person.name}
                  </Link>
                  <span className="text-muted-foreground"> · {link.credit}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {film.screenings.length ? (
          <div className="mt-10">
            <h2 className="text-xl font-semibold">Screenings</h2>
            <ul className="mt-4 divide-y rounded-xl border">
              {film.screenings.map((screening) => (
                <li key={screening.id} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:justify-between">
                  <span>
                    {formatDate(screening.date)} · {formatTime(screening.startTime)}
                  </span>
                  <Link href={`/venues/${screening.venue.slug}`} className="text-sm text-muted-foreground hover:underline">
                    {screening.venue.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
