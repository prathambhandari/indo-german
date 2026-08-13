import { Article, Category, FestivalEdition } from "@prisma/client";
import { createArticle, updateArticle } from "@/lib/actions/cms";
import { CategorySelectPills, TagPills } from "@/components/admin/category-pills";
import { toDateTimeInput } from "@/lib/dates";
import { normalizeCategorySlug } from "@/lib/categories";
import { ActionForm } from "@/components/admin/action-form";
import { AreaField, CheckField, Field, SelectField } from "@/components/admin/field";
import { SeoFields } from "@/components/admin/forms/seo-fields";
import { editionOptions, publishOptions } from "@/components/admin/forms/shared";
import { RichTextField } from "@/components/admin/rich-text-field";
import { SlugFields } from "@/components/admin/slug-fields";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function ArticleForm({
  article,
  editions,
  categories,
}: {
  article?: Article;
  editions: FestivalEdition[];
  categories: Category[];
}) {
  const action = article ? updateArticle.bind(null, article.id) : createArticle;

  return (
    <ActionForm action={action} className="max-w-3xl">
      <SlugFields
        titleLabel="Title"
        titleName="title"
        slugName="slug"
        defaultTitle={article?.title}
        defaultSlug={article?.slug}
      />
      <AreaField label="Excerpt" name="excerpt" defaultValue={article?.excerpt} rows={3} maxLength={300} />
      <div className="space-y-2">
        <Label>Content</Label>
        <RichTextField name="content" defaultValue={article?.content} placeholder="Write the article…" />
      </div>
      <Field label="Cover image URL" name="coverImage" type="url" defaultValue={article?.coverImage} />
      <div className="space-y-2">
        <Label>Category</Label>
        <CategorySelectPills
          name="category"
          categories={categories}
          defaultValue={normalizeCategorySlug(article?.category) || "news"}
        />
      </div>
      <div className="space-y-2">
        <Label>Tags</Label>
        <TagPills name="tags" defaultValue={article?.tags} />
      </div>
      <SelectField label="Festival edition" name="festivalEditionId" defaultValue={article?.festivalEditionId} options={editionOptions(editions)} />
      <SelectField label="Status" name="status" defaultValue={article?.status} options={publishOptions} />
      <Field label="Schedule publish at" name="scheduledAt" type="datetime-local" defaultValue={toDateTimeInput(article?.scheduledAt)} />
      <SeoFields title={article?.seoTitle} description={article?.seoDescription} />
      <CheckField label="Feature on homepage" name="featured" defaultChecked={article?.featured} />
      <Button type="submit">{article ? "Save article" : "Create article"}</Button>
    </ActionForm>
  );
}
