import type { Metadata } from "next";
import { NavLink } from "@/components/public/nav-link";
import { formatDate, formatTime } from "@/lib/dates";
import { eventTypeLabels, filmCategoryLabels, sponsorTierLabels } from "@/lib/labels";
import { getHomepageData, getSettings } from "@/lib/queries/public";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { HeroCarousel } from "@/components/public/hero-carousel";
import { JsonLd } from "@/components/public/json-ld";
import { MediaFrame } from "@/components/public/media-frame";
import { RichHtml } from "@/components/public/rich-html";
import { SectionHeading } from "@/components/public/section-heading";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const meta = pageMetadata({
    title: settings.defaultSeoTitle || settings.festivalName,
    description: settings.defaultSeoDescription || settings.festivalTagline,
    path: "/",
    image: settings.defaultOgImage,
  });
  return {
    ...meta,
    title: { absolute: settings.defaultSeoTitle || settings.festivalName },
  };
}

export default async function HomePage() {
  const data = await getHomepageData();

  return (
    <div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Festival",
          name: data.settings.festivalName,
          description: data.settings.defaultSeoDescription || data.settings.festivalTagline,
          url: absoluteUrl("/"),
          image: data.settings.defaultOgImage || undefined,
          startDate: data.edition?.startDate?.toISOString(),
          endDate: data.edition?.endDate?.toISOString(),
          location: {
            "@type": "Place",
            name: "New Delhi",
            address: data.settings.address || "New Delhi, India",
          },
          organizer: {
            "@type": "Organization",
            name: data.settings.festivalName,
            email: data.settings.contactEmail || undefined,
            url: absoluteUrl("/"),
          },
        }}
      />
      <HeroCarousel
        slides={data.heroes}
        fallbackTitle={data.settings.festivalName}
        fallbackDescription={data.settings.festivalTagline}
      />

      {data.edition?.description ? (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="The festival" title="This year’s edition" />
          <RichHtml html={data.edition.description} className="max-w-2xl" />
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <SectionHeading eyebrow="Programme" title="Featured films" href="/films" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.films.map((film) => (
            <NavLink key={film.id} href={`/films/${film.slug}`} className="group">
              <MediaFrame src={film.poster} alt={film.title} className="aspect-2/3 rounded-xl" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" transitionName={`film-${film.slug}`} />
              <p className="mt-3 text-xs text-muted-foreground">{filmCategoryLabels[film.category]}</p>
              <h3 className="mt-1 text-lg font-semibold group-hover:underline">{film.title}</h3>
              <p className="text-sm text-muted-foreground">{film.director}</p>
            </NavLink>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="This week" title="Upcoming events" href="/events" />
        <div className="grid gap-4 md:grid-cols-2">
          {data.events.map((event) => (
            <NavLink key={event.id} href={`/events/${event.slug}`} className="grid overflow-hidden rounded-xl border md:grid-cols-[160px_1fr]">
              <MediaFrame src={event.image} alt={event.title} className="aspect-4/3 md:aspect-auto md:min-h-full" sizes="(min-width: 768px) 160px, 100vw" transitionName={`event-${event.slug}`} />
              <div className="p-5">
                <p className="text-xs text-muted-foreground">{eventTypeLabels[event.eventType]}</p>
                <h3 className="mt-1 text-lg font-semibold">{event.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {formatDate(event.startDate)} · {formatTime(event.startTime)}
                  {event.venue ? ` · ${event.venue.name}` : ""}
                </p>
              </div>
            </NavLink>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <SectionHeading eyebrow="Diary" title="Schedule preview" href="/schedule" />
        <ol className="divide-y rounded-xl border">
          {data.schedulePreview.map((item) => (
            <li key={`${item.kind}-${item.id}`}>
              <NavLink href={item.href} className="flex flex-col gap-1 px-4 py-4 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="w-24 text-sm text-muted-foreground">{formatTime(item.startTime)}</span>
                <span className="flex-1 font-medium">{item.title}</span>
                <span className="text-sm text-muted-foreground">{item.venue?.name ?? "Venue TBC"}</span>
              </NavLink>
            </li>
          ))}
        </ol>
      </section>

      {data.people.length ? (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="Guests" title="Festival guests" href="/people" />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {data.people.map((person) => (
              <NavLink key={person.id} href={`/people/${person.slug}`} className="group">
                <MediaFrame src={person.photo} alt={person.name} className="aspect-3/4 rounded-xl" sizes="(min-width: 1024px) 16vw, 50vw" transitionName={`person-${person.slug}`} />
                <h3 className="mt-3 font-medium group-hover:underline">{person.name}</h3>
                <p className="text-xs text-muted-foreground">{person.role}</p>
              </NavLink>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <SectionHeading eyebrow="Journal" title="Latest articles" href="/articles" />
        <div className="grid gap-6 md:grid-cols-3">
          {data.articles.map((article) => (
            <NavLink key={article.id} href={`/articles/${article.slug}`} className="group">
              <MediaFrame src={article.coverImage} alt={article.title} className="aspect-16/10 rounded-xl" sizes="(min-width: 768px) 33vw, 100vw" transitionName={`article-${article.slug}`} />
              <h3 className="mt-3 text-lg font-semibold group-hover:underline">{article.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{article.excerpt}</p>
            </NavLink>
          ))}
        </div>
      </section>

      {data.sponsors.length ? (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading eyebrow="With" title="Partners" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.sponsors.map((sponsor) => (
              <a
                key={sponsor.id}
                href={sponsor.website || undefined}
                className="rounded-xl border px-4 py-5 text-center"
                target={sponsor.website ? "_blank" : undefined}
                rel={sponsor.website ? "noreferrer" : undefined}
              >
                <p className="text-xs text-muted-foreground">{sponsorTierLabels[sponsor.tier]}</p>
                <p className="mt-1 text-sm font-medium">{sponsor.name}</p>
              </a>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
