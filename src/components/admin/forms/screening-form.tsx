import { FestivalEdition, Film, Screening, Venue } from "@prisma/client";
import { createScreening, updateScreening } from "@/lib/actions/cms";
import { toDateInput } from "@/lib/dates";
import { ActionForm } from "@/components/admin/action-form";
import { AreaField, Field, SelectField } from "@/components/admin/field";
import { editionOptions, screeningStatusOptions } from "@/components/admin/forms/shared";
import { Button } from "@/components/ui/button";

export function ScreeningForm({
  screening,
  films,
  venues,
  editions,
}: {
  screening?: Screening;
  films: Film[];
  venues: Venue[];
  editions: FestivalEdition[];
}) {
  const action = screening ? updateScreening.bind(null, screening.id) : createScreening;

  return (
    <ActionForm action={action} className="max-w-2xl">
      <SelectField
        label="Film"
        name="filmId"
        defaultValue={screening?.filmId}
        options={films.map((film) => ({ value: film.id, label: film.title }))}
      />
      <SelectField
        label="Venue"
        name="venueId"
        defaultValue={screening?.venueId}
        options={venues.map((venue) => ({ value: venue.id, label: venue.name }))}
      />
      <SelectField label="Festival edition" name="festivalEditionId" defaultValue={screening?.festivalEditionId} options={editionOptions(editions)} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Date" name="date" type="date" defaultValue={toDateInput(screening?.date)} required />
        <Field label="Start time" name="startTime" type="time" defaultValue={screening?.startTime} required />
        <Field label="End time" name="endTime" type="time" defaultValue={screening?.endTime} />
      </div>
      <Field label="Ticket URL" name="ticketUrl" type="url" defaultValue={screening?.ticketUrl} />
      <Field label="Capacity" name="capacity" type="number" min={1} max={100000} defaultValue={screening?.capacity} />
      <SelectField label="Status" name="status" defaultValue={screening?.status} options={screeningStatusOptions} />
      <AreaField label="Notes" name="notes" defaultValue={screening?.notes} rows={3} />
      <Button type="submit">{screening ? "Save screening" : "Create screening"}</Button>
    </ActionForm>
  );
}
