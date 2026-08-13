import { FestivalEdition, Person } from "@prisma/client";
import { createPerson, updatePerson } from "@/lib/actions/cms";
import { ActionForm } from "@/components/admin/action-form";
import { AreaField, CheckField, Field, SelectField } from "@/components/admin/field";
import { SeoFields } from "@/components/admin/forms/seo-fields";
import { editionOptions, publishOptions } from "@/components/admin/forms/shared";
import { RichTextField } from "@/components/admin/rich-text-field";
import { SlugFields } from "@/components/admin/slug-fields";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function PersonForm({ person, editions }: { person?: Person; editions: FestivalEdition[] }) {
  const action = person ? updatePerson.bind(null, person.id) : createPerson;

  return (
    <ActionForm action={action} className="max-w-2xl">
      <SlugFields
        titleLabel="Name"
        titleName="name"
        slugName="slug"
        defaultTitle={person?.name}
        defaultSlug={person?.slug}
      />
      <Field label="Role" name="role" defaultValue={person?.role} />
      <Field label="Country" name="country" defaultValue={person?.country} />
      <Field label="Photo URL" name="photo" type="url" defaultValue={person?.photo} />
      <AreaField label="Short bio" name="shortBio" defaultValue={person?.shortBio} rows={3} maxLength={300} />
      <div className="space-y-2">
        <Label>Full bio</Label>
        <RichTextField name="fullBio" defaultValue={person?.fullBio} placeholder="Write the guest biography…" />
      </div>
      <Field label="Website" name="website" type="url" defaultValue={person?.website} />
      <Field label="Instagram" name="instagram" type="url" defaultValue={person?.instagram} />
      <SelectField label="Festival edition" name="festivalEditionId" defaultValue={person?.festivalEditionId} options={editionOptions(editions)} />
      <SelectField label="Status" name="status" defaultValue={person?.status} options={publishOptions} />
      <SeoFields title={person?.seoTitle} description={person?.seoDescription} />
      <CheckField label="Feature on homepage" name="featured" defaultChecked={person?.featured} />
      <Button type="submit">{person ? "Save person" : "Create person"}</Button>
    </ActionForm>
  );
}
