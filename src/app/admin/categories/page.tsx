import { getCategories } from "@/lib/queries/admin";
import { CategoryManager } from "@/components/admin/category-pills";
import { PageHeader } from "@/components/admin/page-header";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div>
      <PageHeader
        title="Categories"
        description="Create, rename, and remove article categories. These appear as pills on article forms and the public journal."
      />
      <CategoryManager categories={categories} />
    </div>
  );
}
