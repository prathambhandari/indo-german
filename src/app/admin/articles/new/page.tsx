import { getCategories, getEditions } from "@/lib/queries/admin";
import { ArticleForm } from "@/components/admin/forms/article-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function NewArticlePage() {
  const [editions, categories] = await Promise.all([getEditions(), getCategories()]);
  return (
    <div>
      <PageHeader title="New article" />
      <ArticleForm editions={editions} categories={categories} />
    </div>
  );
}
