import { HomepageHero } from "@prisma/client";
import { createHero, updateHero } from "@/lib/actions/cms";
import { ActionForm } from "@/components/admin/action-form";
import { AreaField, CheckField, Field } from "@/components/admin/field";
import { Button } from "@/components/ui/button";

export function HeroForm({ hero }: { hero?: HomepageHero }) {
  const action = hero ? updateHero.bind(null, hero.id) : createHero;

  return (
    <ActionForm action={action} className="max-w-2xl">
      <Field label="Title" name="title" defaultValue={hero?.title} required />
      <Field label="Subtitle" name="subtitle" defaultValue={hero?.subtitle} hint="Small line above the title, e.g. 2026 · New Delhi" />
      <AreaField label="Description" name="description" defaultValue={hero?.description} rows={3} />
      <Field
        label="Background image URL"
        name="backgroundImage"
        type="url"
        defaultValue={hero?.backgroundImage}
        hint="Wide landscape images work best. Use a media library URL or an external image."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Primary button label" name="primaryButtonLabel" defaultValue={hero?.primaryButtonLabel} maxLength={40} />
        <Field label="Primary button URL" name="primaryButtonUrl" defaultValue={hero?.primaryButtonUrl} placeholder="/films" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Secondary button label" name="secondaryButtonLabel" defaultValue={hero?.secondaryButtonLabel} maxLength={40} />
        <Field label="Secondary button URL" name="secondaryButtonUrl" defaultValue={hero?.secondaryButtonUrl} placeholder="/schedule" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Order"
          name="sortOrder"
          type="number"
          defaultValue={hero?.sortOrder ?? 0}
          hint="Lower numbers appear first."
        />
        <Field
          label="Seconds on screen"
          name="durationSeconds"
          type="number"
          defaultValue={hero?.durationSeconds ?? 7}
          min={3}
          max={30}
          hint="How long this slide stays before the next one. 3–30 seconds."
        />
      </div>
      <CheckField label="Active in the carousel" name="active" defaultChecked={hero?.active ?? true} />
      <Button type="submit">{hero ? "Save slide" : "Add slide"}</Button>
    </ActionForm>
  );
}
