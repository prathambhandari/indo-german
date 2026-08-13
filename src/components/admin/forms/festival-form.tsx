import { FestivalEdition } from "@prisma/client";
import { createFestival, updateFestival } from "@/lib/actions/cms";
import { toDateInput } from "@/lib/dates";
import { ActionForm } from "@/components/admin/action-form";
import { CheckField, Field, SelectField } from "@/components/admin/field";
import { SeoFields } from "@/components/admin/forms/seo-fields";
import { festivalStatusOptions } from "@/components/admin/forms/shared";
import { RichTextField } from "@/components/admin/rich-text-field";
import { SlugFields } from "@/components/admin/slug-fields";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function FestivalForm({ festival }: { festival?: FestivalEdition }) {
  const action = festival ? updateFestival.bind(null, festival.id) : createFestival;

  return (
    <ActionForm action={action} className="max-w-2xl">
      <SlugFields
        titleLabel="Name"
        titleName="name"
        slugName="slug"
        defaultTitle={festival?.name}
        defaultSlug={festival?.slug}
      />
      <Field label="Year" name="year" type="number" min={2000} max={2100} defaultValue={festival?.year} required />
      <div className="space-y-2">
        <Label>Description</Label>
        <RichTextField name="description" defaultValue={festival?.description} placeholder="Write the edition description…" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Start date" name="startDate" type="date" defaultValue={toDateInput(festival?.startDate)} required />
        <Field label="End date" name="endDate" type="date" defaultValue={toDateInput(festival?.endDate)} required />
      </div>
      <Field label="Hero image URL" name="heroImage" type="url" defaultValue={festival?.heroImage} />
      <SelectField label="Status" name="status" defaultValue={festival?.status} options={festivalStatusOptions} />
      <SeoFields title={festival?.seoTitle} description={festival?.seoDescription} />
      <div className="flex gap-6">
        <CheckField label="Published" name="published" defaultChecked={festival?.published} />
        <CheckField label="Featured edition" name="featured" defaultChecked={festival?.featured} />
      </div>
      <Button type="submit">{festival ? "Save festival" : "Create festival"}</Button>
    </ActionForm>
  );
}
