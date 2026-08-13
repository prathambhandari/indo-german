import { NavLink } from "@/components/public/nav-link";
import { getPublicVenues } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";
import { EmptyState, PageIntro } from "@/components/public/page-intro";
import { MediaFrame } from "@/components/public/media-frame";

export const metadata = pageMetadata({
  title: "Venues",
  description: "Screening rooms and festival venues for Indo-German Film Week in New Delhi.",
  path: "/venues",
});

export default async function VenuesPage() {
  const venues = await getPublicVenues();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Houses" title="Venues" />
      {venues.length ? (
        <div className="grid gap-6 md:grid-cols-3">
          {venues.map((venue) => (
            <NavLink key={venue.id} href={`/venues/${venue.slug}`} className="group">
              <MediaFrame src={venue.image} alt={venue.name} className="aspect-4/3 rounded-xl" sizes="(min-width: 768px) 50vw, 100vw" transitionName={`venue-${venue.slug}`} />
              <h2 className="mt-3 text-xl font-semibold group-hover:underline">{venue.name}</h2>
              <p className="text-sm text-muted-foreground">{venue.city}</p>
            </NavLink>
          ))}
        </div>
      ) : (
        <EmptyState title="No venues yet." />
      )}
    </div>
  );
}
