import { NavLink } from "@/components/public/nav-link";
import { formatDate, formatTime } from "@/lib/dates";
import { eventTypeLabels } from "@/lib/labels";
import { getPublicEvents } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";
import { EmptyState, PageIntro } from "@/components/public/page-intro";
import { MediaFrame } from "@/components/public/media-frame";

export const metadata = pageMetadata({
  title: "Events",
  description: "Panels, masterclasses, ceremonies, and conversations at Indo-German Film Week.",
  path: "/events",
});

export default async function EventsPage() {
  const events = await getPublicEvents();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Conversations" title="Events" description="Panels, masterclasses, ceremonies, and the rest of the public programme." />
      {events.length ? (
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((event) => (
            <NavLink key={event.id} href={`/events/${event.slug}`} className="overflow-hidden rounded-xl border">
              <MediaFrame src={event.image} alt={event.title} className="aspect-16/9" sizes="(min-width: 768px) 50vw, 100vw" transitionName={`event-${event.slug}`} />
              <div className="p-5">
                <p className="text-xs text-muted-foreground">{eventTypeLabels[event.eventType]}</p>
                <h2 className="mt-1 text-xl font-semibold">{event.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {formatDate(event.startDate)} · {formatTime(event.startTime)}
                  {event.venue ? ` · ${event.venue.name}` : ""}
                </p>
                {event.shortDescription ? <p className="mt-3 text-sm text-muted-foreground">{event.shortDescription}</p> : null}
              </div>
            </NavLink>
          ))}
        </div>
      ) : (
        <EmptyState title="No published events yet." />
      )}
    </div>
  );
}
