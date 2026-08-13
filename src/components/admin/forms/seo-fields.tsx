import { AreaField, Field } from "@/components/admin/field";

export function SeoFields({
  title,
  description,
}: {
  title?: string | null;
  description?: string | null;
}) {
  return (
    <div className="space-y-4 rounded-xl border p-4">
      <p className="text-sm font-medium">Search appearance</p>
      <Field
        label="SEO title"
        name="seoTitle"
        defaultValue={title}
        maxLength={70}
        hint="Up to 70 characters. Shown in search results and browser tabs."
      />
      <AreaField
        label="SEO description"
        name="seoDescription"
        defaultValue={description}
        rows={3}
        maxLength={160}
        hint="Up to 160 characters. Used for search snippets and social shares."
      />
    </div>
  );
}
