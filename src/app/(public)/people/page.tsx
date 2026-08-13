import { NavLink } from "@/components/public/nav-link";
import { getPublicPeople } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";
import { EmptyState, PageIntro } from "@/components/public/page-intro";
import { MediaFrame } from "@/components/public/media-frame";

export const metadata = pageMetadata({
  title: "Guests",
  description: "Directors, actors, producers, and programmers appearing at Indo-German Film Week.",
  path: "/people",
});

export default async function PeoplePage() {
  const people = await getPublicPeople();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Guests" title="People" />
      {people.length ? (
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {people.map((person) => (
            <NavLink key={person.id} href={`/people/${person.slug}`} className="group">
              <MediaFrame src={person.photo} alt={person.name} className="aspect-3/4 rounded-xl" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" transitionName={`person-${person.slug}`} />
              <h2 className="mt-3 font-semibold group-hover:underline">{person.name}</h2>
              <p className="text-sm text-muted-foreground">{person.role}</p>
            </NavLink>
          ))}
        </div>
      ) : (
        <EmptyState title="No published guests yet." />
      )}
    </div>
  );
}
