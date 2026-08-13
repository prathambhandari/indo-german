import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, formatTime } from "@/lib/dates";
import { excerptFromHtml } from "@/lib/html";
import { eventTypeLabels } from "@/lib/labels";
import { getPublicEvent } from "@/lib/queries/public";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/public/json-ld";
import { MediaFrame } from "@/components/public/media-frame";
import { RichHtml } from "@/components/public/rich-html";
import { Button } from "@/components/ui/button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const event = await getPublicEvent((await params).slug);
  if (!event) return { title: "Event" };
  return pageMetadata({
    title: event.seoTitle || event.title,
    description: event.seoDescription || event.shortDescription || excerptFromHtml(event.description),
    path: `/events/${event.slug}`,
    image: event.image,
  });
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const event = await getPublicEvent((await params).slug);
  if (!event) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Events", path: "/events" },
            { name: event.title, path: `/events/${event.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Event",
            name: event.title,
            description: event.seoDescription || event.shortDescription || excerptFromHtml(event.description),
            image: event.image || undefined,
            startDate: event.startDate.toISOString(),
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            eventStatus: "https://schema.org/EventScheduled",
            location: event.venue
              ? {
                  "@type": "Place",
                  name: event.venue.name,
                  address: [event.venue.address, event.venue.city, event.venue.country].filter(Boolean).join(", "),
                }
              : undefined,
            url: absoluteUrl(`/events/${event.slug}`),
          },
        ]}
      />
      <p className="text-sm text-muted-foreground">{eventTypeLabels[event.eventType]}</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">{event.title}</h1>
      <p className="mt-3 text-muted-foreground">
        {formatDate(event.startDate)} · {formatTime(event.startTime)}
        {event.venue ? (
          <>
            {" · "}
            <Link href={`/venues/${event.venue.slug}`} className="hover:underline">
              {event.venue.name}
            </Link>
          </>
        ) : null}
      </p>
      <MediaFrame src={event.image} alt={event.title} className="mt-8 aspect-16/9 rounded-xl" priority transitionName={`event-${event.slug}`} />
      <RichHtml html={event.description || event.shortDescription} className="mt-8" />
      {event.people.length ? (
        <div className="mt-10">
          <h2 className="text-xl font-semibold">Speakers</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {event.people.map((link) => (
              <li key={link.id}>
                <Link href={`/people/${link.person.slug}`} className="font-medium hover:underline">
                  {link.person.name}
                </Link>
                <p className="text-sm text-muted-foreground">{link.credit}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {event.registrationUrl ? (
        <Button className="mt-10" nativeButton={false} render={<a href={event.registrationUrl} target="_blank" rel="noreferrer" />}>
          Register
        </Button>
      ) : null}
    </article>
  );
}
