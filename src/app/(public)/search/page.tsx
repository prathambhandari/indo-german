import Link from "next/link";
import { searchPublic } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";
import { EmptyState, PageIntro } from "@/components/public/page-intro";
import { SearchForm } from "@/components/public/search-form";

export const metadata = pageMetadata({
  title: "Search",
  description: "Find a film, event, guest, or venue at Indo-German Film Week.",
  path: "/search",
  noIndex: true,
});

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = await searchPublic(q);
  const groups = [
    { label: "Films", items: results.films.map((item) => ({ href: `/films/${item.slug}`, title: item.title, meta: item.director })) },
    { label: "Events", items: results.events.map((item) => ({ href: `/events/${item.slug}`, title: item.title, meta: item.shortDescription })) },
    { label: "Articles", items: results.articles.map((item) => ({ href: `/articles/${item.slug}`, title: item.title, meta: item.excerpt })) },
    { label: "People", items: results.people.map((item) => ({ href: `/people/${item.slug}`, title: item.name, meta: item.role })) },
    { label: "Venues", items: results.venues.map((item) => ({ href: `/venues/${item.slug}`, title: item.name, meta: item.city })) },
  ].filter((group) => group.items.length);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Search" title="Find a film, event, or guest" />
      <SearchForm defaultValue={q} className="max-w-md" />
      {q.trim().length < 2 ? (
        <p className="mt-8 text-sm text-muted-foreground">Type at least two characters.</p>
      ) : groups.length ? (
        <div className="mt-10 space-y-8">
          {groups.map((group) => (
            <section key={group.label}>
              <h2 className="text-sm font-medium text-muted-foreground">{group.label}</h2>
              <ul className="mt-3 divide-y rounded-xl border">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block px-4 py-3 hover:bg-muted/50">
                      <p className="font-medium">{item.title}</p>
                      {item.meta ? <p className="text-sm text-muted-foreground">{item.meta}</p> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState title={`No results for “${q}”.`} description="Try a film title, guest name, or venue." />
        </div>
      )}
    </div>
  );
}
