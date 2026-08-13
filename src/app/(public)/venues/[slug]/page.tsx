import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, formatTime } from "@/lib/dates";
import { excerptFromHtml } from "@/lib/html";
import { getPublicVenue } from "@/lib/queries/public";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/public/json-ld";
import { MediaFrame } from "@/components/public/media-frame";
import { RichHtml } from "@/components/public/rich-html";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const venue = await getPublicVenue((await params).slug);
  if (!venue) return { title: "Venue" };
  return pageMetadata({
    title: venue.name,
    description: excerptFromHtml(venue.description),
    path: `/venues/${venue.slug}`,
    image: venue.image,
  });
}

export default async function VenueDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const venue = await getPublicVenue((await params).slug);
  if (!venue) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Venues", path: "/venues" },
            { name: venue.name, path: `/venues/${venue.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Place",
            name: venue.name,
            description: excerptFromHtml(venue.description) || undefined,
            image: venue.image || undefined,
            address: [venue.address, venue.city, venue.country].filter(Boolean).join(", ") || undefined,
            url: absoluteUrl(`/venues/${venue.slug}`),
            maximumAttendeeCapacity: venue.capacity || undefined,
          },
        ]}
      />
      <h1 className="text-4xl font-semibold tracking-tight">{venue.name}</h1>
      <p className="mt-2 text-muted-foreground">
        {[venue.address, venue.city, venue.country].filter(Boolean).join(", ")}
      </p>
      <MediaFrame src={venue.image} alt={venue.name} className="mt-8 aspect-16/9 rounded-xl" priority transitionName={`venue-${venue.slug}`} />
      <RichHtml html={venue.description} className="mt-8" />
      {venue.capacity ? <p className="mt-3 text-sm text-muted-foreground">Capacity · {venue.capacity}</p> : null}
      {venue.mapUrl ? (
        <a href={venue.mapUrl} className="mt-4 inline-block text-sm underline underline-offset-4" target="_blank" rel="noreferrer">
          Open map
        </a>
      ) : null}
      {venue.screenings.length ? (
        <div className="mt-10">
          <h2 className="text-xl font-semibold">Screenings</h2>
          <ul className="mt-4 divide-y rounded-xl border">
            {venue.screenings.map((screening) => (
              <li key={screening.id} className="flex justify-between gap-4 px-4 py-3">
                <Link href={`/films/${screening.film.slug}`} className="hover:underline">
                  {screening.film.title}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {formatDate(screening.date)} · {formatTime(screening.startTime)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}
