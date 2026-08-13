import { FestivalEdition, Venue } from "@prisma/client";
import { createVenue, updateVenue } from "@/lib/actions/cms";
import { ActionForm } from "@/components/admin/action-form";
import { Field, SelectField } from "@/components/admin/field";
import { editionOptions } from "@/components/admin/forms/shared";
import { RichTextField } from "@/components/admin/rich-text-field";
import { SlugFields } from "@/components/admin/slug-fields";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function VenueForm({ venue, editions }: { venue?: Venue; editions: FestivalEdition[] }) {
  const action = venue ? updateVenue.bind(null, venue.id) : createVenue;

  return (
    <ActionForm action={action} className="max-w-2xl">
      <SlugFields
        titleLabel="Name"
        titleName="name"
        slugName="slug"
        defaultTitle={venue?.name}
        defaultSlug={venue?.slug}
      />
      <div className="space-y-2">
        <Label>Description</Label>
        <RichTextField name="description" defaultValue={venue?.description} placeholder="Write the venue description…" />
      </div>
      <Field label="Address" name="address" defaultValue={venue?.address} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="City" name="city" defaultValue={venue?.city} />
        <Field label="Country" name="country" defaultValue={venue?.country} />
      </div>
      <Field label="Map URL" name="mapUrl" type="url" defaultValue={venue?.mapUrl} />
      <Field label="Image URL" name="image" type="url" defaultValue={venue?.image} />
      <Field label="Capacity" name="capacity" type="number" min={1} max={100000} defaultValue={venue?.capacity} />
      <Field label="Contact email" name="contactEmail" type="email" defaultValue={venue?.contactEmail} />
      <SelectField label="Festival edition" name="festivalEditionId" defaultValue={venue?.festivalEditionId} options={editionOptions(editions)} />
      <Button type="submit">{venue ? "Save venue" : "Create venue"}</Button>
    </ActionForm>
  );
}
