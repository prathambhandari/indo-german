import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCategories, getEditions } from "@/lib/queries/admin";
import { ArticleForm } from "@/components/admin/forms/article-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const [article, editions, categories] = await Promise.all([
    prisma.article.findUnique({ where: { id: (await params).id } }),
    getEditions(),
    getCategories(),
  ]);
  if (!article) notFound();
  return (
    <div>
      <PageHeader title={`Edit ${article.title}`} />
      <ArticleForm article={article} editions={editions} categories={categories} />
    </div>
  );
}
