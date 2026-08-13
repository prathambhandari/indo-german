import Link from "next/link";
import { dateKey, formatDay, formatTime } from "@/lib/dates";
import { getPublicVenues, getScheduleItems } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";
import { EmptyState, FilterChip, PageIntro } from "@/components/public/page-intro";

export const metadata = pageMetadata({
  title: "Schedule",
  description: "Screenings and events by day, venue, and type at Indo-German Film Week.",
  path: "/schedule",
});

export default async function SchedulePage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string; venue?: string; type?: string }>;
}) {
  const filters = await searchParams;
  const [items, venues] = await Promise.all([getScheduleItems(), getPublicVenues()]);
  const dates = Array.from(new Set(items.map((item) => dateKey(item.date))));

  const filtered = items.filter((item) => {
    if (filters.date && dateKey(item.date) !== filters.date) return false;
    if (filters.venue && item.venue?.id !== filters.venue) return false;
    if (filters.type && item.kind !== filters.type) return false;
    return true;
  });

  const grouped = dates
    .filter((date) => filtered.some((item) => dateKey(item.date) === date))
    .map((date) => ({
      date,
      label: formatDay(date),
      items: filtered.filter((item) => dateKey(item.date) === date),
    }));

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Diary" title="Schedule" description="Screenings and events, generated from the CMS — not a separate calendar." />
      <div className="flex flex-wrap gap-2">
        <FilterChip href="/schedule" active={!filters.date && !filters.venue && !filters.type}>
          All
        </FilterChip>
        {dates.map((date) => (
          <FilterChip key={date} href={`/schedule?date=${date}`} active={filters.date === date}>
            {formatDay(date).split("—")[0]}
          </FilterChip>
        ))}
        <FilterChip href="/schedule?type=screening" active={filters.type === "screening"}>
          Films
        </FilterChip>
        <FilterChip href="/schedule?type=event" active={filters.type === "event"}>
          Events
        </FilterChip>
        {venues.map((venue) => (
          <FilterChip key={venue.id} href={`/schedule?venue=${venue.id}`} active={filters.venue === venue.id}>
            {venue.name}
          </FilterChip>
        ))}
      </div>
      <div className="mt-10 space-y-10">
        {grouped.map((group) => (
          <section key={group.date}>
            <h2 className="text-sm font-medium text-muted-foreground">{group.label}</h2>
            <ol className="mt-3 divide-y rounded-xl border">
              {group.items.map((item) => (
                <li key={`${item.kind}-${item.id}`}>
                  <Link href={item.href} className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="w-24 shrink-0 text-sm text-muted-foreground">{formatTime(item.startTime)}</span>
                    <span className="flex-1">
                      <span className="block font-medium">{item.title}</span>
                      <span className="text-sm text-muted-foreground">{item.typeLabel}</span>
                    </span>
                    <span className="text-sm text-muted-foreground">{item.venue?.name ?? "Venue TBC"}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ))}
        {!grouped.length ? <EmptyState title="No programme items match these filters." /> : null}
      </div>
    </div>
  );
}
