import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/dates";
import { excerptFromHtml } from "@/lib/html";
import { categoryLabel, listCategories } from "@/lib/categories";
import { getPublicArticle } from "@/lib/queries/public";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/public/json-ld";
import { MediaFrame } from "@/components/public/media-frame";
import { RichHtml } from "@/components/public/rich-html";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const article = await getPublicArticle((await params).slug);
  if (!article) return { title: "Article" };
  return pageMetadata({
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt || excerptFromHtml(article.content),
    path: `/articles/${article.slug}`,
    image: article.ogImage || article.coverImage,
    type: "article",
    publishedTime: article.publishedAt?.toISOString(),
    authors: article.author?.name ? [article.author.name] : undefined,
  });
}

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [article, categories] = await Promise.all([
    getPublicArticle((await params).slug),
    listCategories(),
  ]);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Articles", path: "/articles" },
            { name: article.title, path: `/articles/${article.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: article.title,
            description: article.seoDescription || article.excerpt || excerptFromHtml(article.content),
            image: article.coverImage || undefined,
            datePublished: article.publishedAt?.toISOString(),
            author: article.author?.name ? { "@type": "Person", name: article.author.name } : undefined,
            url: absoluteUrl(`/articles/${article.slug}`),
          },
        ]}
      />
      <p className="text-sm text-muted-foreground">{categoryLabel(article.category, categories)}</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">{article.title}</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {article.author?.name ? `${article.author.name} · ` : ""}
        {article.publishedAt ? formatDate(article.publishedAt) : ""}
      </p>
      <MediaFrame src={article.coverImage} alt={article.title} className="mt-8 aspect-16/9 rounded-xl" priority transitionName={`article-${article.slug}`} />
      <RichHtml html={article.content} className="mt-8" />
    </article>
  );
}
