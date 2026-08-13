import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { excerptFromHtml } from "@/lib/html";
import { getPublicPerson } from "@/lib/queries/public";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/public/json-ld";
import { MediaFrame } from "@/components/public/media-frame";
import { RichHtml } from "@/components/public/rich-html";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const person = await getPublicPerson((await params).slug);
  if (!person) return { title: "Guest" };
  return pageMetadata({
    title: person.seoTitle || person.name,
    description: person.seoDescription || person.shortBio || excerptFromHtml(person.fullBio),
    path: `/people/${person.slug}`,
    image: person.photo,
  });
}

export default async function PersonDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const person = await getPublicPerson((await params).slug);
  if (!person) notFound();

  return (
    <article className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[260px_1fr]">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Guests", path: "/people" },
            { name: person.name, path: `/people/${person.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: person.name,
            description: person.seoDescription || person.shortBio || excerptFromHtml(person.fullBio),
            image: person.photo || undefined,
            jobTitle: person.role || undefined,
            nationality: person.country || undefined,
            url: absoluteUrl(`/people/${person.slug}`),
          },
        ]}
      />
      <MediaFrame src={person.photo} alt={person.name} className="aspect-3/4 rounded-xl" priority sizes="260px" transitionName={`person-${person.slug}`} />
      <div>
        <p className="text-sm text-muted-foreground">{person.role}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{person.name}</h1>
        {person.country ? <p className="mt-2 text-muted-foreground">{person.country}</p> : null}
        <RichHtml html={person.fullBio || person.shortBio} className="mt-6" />
        {person.films.length ? (
          <div className="mt-8">
            <h2 className="text-xl font-semibold">Films</h2>
            <ul className="mt-3 space-y-2">
              {person.films.map((link) => (
                <li key={link.id}>
                  <Link href={`/films/${link.film.slug}`} className="hover:underline">
                    {link.film.title}
                  </Link>
                  <span className="text-muted-foreground"> · {link.credit}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {person.events.length ? (
          <div className="mt-8">
            <h2 className="text-xl font-semibold">Events</h2>
            <ul className="mt-3 space-y-2">
              {person.events.map((link) => (
                <li key={link.id}>
                  <Link href={`/events/${link.event.slug}`} className="hover:underline">
                    {link.event.title}
                  </Link>
                  <span className="text-muted-foreground"> · {link.credit}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </article>
  );
}
