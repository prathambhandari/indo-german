import { FestivalEdition, Sponsor } from "@prisma/client";
import { createSponsor, updateSponsor } from "@/lib/actions/cms";
import { ActionForm } from "@/components/admin/action-form";
import { AreaField, CheckField, Field, SelectField } from "@/components/admin/field";
import { editionOptions, sponsorTierOptions } from "@/components/admin/forms/shared";
import { Button } from "@/components/ui/button";

export function SponsorForm({ sponsor, editions }: { sponsor?: Sponsor; editions: FestivalEdition[] }) {
  const action = sponsor ? updateSponsor.bind(null, sponsor.id) : createSponsor;

  return (
    <ActionForm action={action} className="max-w-2xl">
      <Field label="Name" name="name" defaultValue={sponsor?.name} required minLength={2} maxLength={120} />
      <Field label="Logo URL" name="logo" type="url" defaultValue={sponsor?.logo} />
      <Field label="Website" name="website" type="url" defaultValue={sponsor?.website} />
      <AreaField label="Description" name="description" defaultValue={sponsor?.description} rows={3} />
      <SelectField label="Tier" name="tier" defaultValue={sponsor?.tier} options={sponsorTierOptions} />
      <Field label="Order" name="sortOrder" type="number" defaultValue={sponsor?.sortOrder ?? 0} />
      <SelectField label="Festival edition" name="festivalEditionId" defaultValue={sponsor?.festivalEditionId} options={editionOptions(editions)} />
      <div className="flex gap-6">
        <CheckField label="Published" name="published" defaultChecked={sponsor?.published ?? true} />
        <CheckField label="Featured" name="featured" defaultChecked={sponsor?.featured} />
      </div>
      <Button type="submit">{sponsor ? "Save sponsor" : "Create sponsor"}</Button>
    </ActionForm>
  );
}
