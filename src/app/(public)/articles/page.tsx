import { NavLink } from "@/components/public/nav-link";
import { categoryLabel, listCategories, normalizeCategorySlug } from "@/lib/categories";
import { formatDate } from "@/lib/dates";
import { getPublicArticles } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";
import { EmptyState, FilterChip, PageIntro } from "@/components/public/page-intro";
import { MediaFrame } from "@/components/public/media-frame";

export const metadata = pageMetadata({
  title: "Articles",
  description: "News, interviews, and festival updates from Indo-German Film Week.",
  path: "/articles",
});

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [articles, categories] = await Promise.all([getPublicArticles(), listCategories()]);
  const filtered = category
    ? articles.filter((article) => normalizeCategorySlug(article.category) === category)
    : articles;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <PageIntro kicker="Journal" title="Articles" />
      <div className="-mx-1 flex flex-wrap gap-2 overflow-x-auto px-1 pb-1">
        <FilterChip href="/articles" active={!category}>
          All
        </FilterChip>
        {categories.map((item) => (
          <FilterChip key={item.id} href={`/articles?category=${item.slug}`} active={category === item.slug}>
            {item.name}
          </FilterChip>
        ))}
      </div>
      {filtered.length ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filtered.map((article) => (
            <NavLink key={article.id} href={`/articles/${article.slug}`} className="group">
              <MediaFrame src={article.coverImage} alt={article.title} className="aspect-16/9 rounded-xl" sizes="(min-width: 768px) 50vw, 100vw" transitionName={`article-${article.slug}`} />
              <p className="mt-3 text-xs text-muted-foreground">{categoryLabel(article.category, categories)}</p>
              <h2 className="mt-1 text-2xl font-semibold group-hover:underline">{article.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{article.excerpt}</p>
              {article.publishedAt ? <p className="mt-2 text-xs text-muted-foreground">{formatDate(article.publishedAt)}</p> : null}
            </NavLink>
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <EmptyState title={category ? "No articles in this category yet." : "No published articles yet."} />
        </div>
      )}
    </div>
  );
}
