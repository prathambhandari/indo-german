import { Event, FestivalEdition, Person, Venue } from "@prisma/client";
import { createEvent, updateEvent } from "@/lib/actions/cms";
import { toDateInput, toDateTimeInput } from "@/lib/dates";
import { ActionForm } from "@/components/admin/action-form";
import { AreaField, CheckField, Field, SelectField } from "@/components/admin/field";
import { SeoFields } from "@/components/admin/forms/seo-fields";
import { editionOptions, eventTypeOptions, publishOptions } from "@/components/admin/forms/shared";
import { RichTextField } from "@/components/admin/rich-text-field";
import { SlugFields } from "@/components/admin/slug-fields";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function EventForm({
  event,
  venues,
  editions,
  people,
  selectedPersonIds = [],
}: {
  event?: Event;
  venues: Venue[];
  editions: FestivalEdition[];
  people: Person[];
  selectedPersonIds?: string[];
}) {
  const action = event ? updateEvent.bind(null, event.id) : createEvent;

  return (
    <ActionForm action={action} className="max-w-3xl">
      <SlugFields
        titleLabel="Title"
        titleName="title"
        slugName="slug"
        defaultTitle={event?.title}
        defaultSlug={event?.slug}
      />
      <SelectField label="Type" name="eventType" defaultValue={event?.eventType} options={eventTypeOptions} />
      <AreaField label="Short description" name="shortDescription" defaultValue={event?.shortDescription} rows={3} />
      <div className="space-y-2">
        <Label>Description</Label>
        <RichTextField
          name="description"
          defaultValue={event?.description}
          placeholder="Write the event description…"
        />
      </div>
      <Field label="Image URL" name="image" type="url" defaultValue={event?.image} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Start date" name="startDate" type="date" defaultValue={toDateInput(event?.startDate)} required />
        <Field label="Start time" name="startTime" type="time" defaultValue={event?.startTime} required />
        <Field label="End time" name="endTime" type="time" defaultValue={event?.endTime} />
      </div>
      <SelectField
        label="Venue"
        name="venueId"
        defaultValue={event?.venueId}
        options={[{ value: "", label: "No venue" }, ...venues.map((venue) => ({ value: venue.id, label: venue.name }))]}
      />
      <SelectField label="Festival edition" name="festivalEditionId" defaultValue={event?.festivalEditionId} options={editionOptions(editions)} />
      <Field label="Registration URL" name="registrationUrl" type="url" defaultValue={event?.registrationUrl} />
      <div>
        <p className="mb-2 text-sm font-medium">People</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {people.map((person) => (
            <label key={person.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="personIds"
                value={person.id}
                defaultChecked={selectedPersonIds.includes(person.id)}
              />
              {person.name}
            </label>
          ))}
        </div>
      </div>
      <SelectField label="Publish status" name="status" defaultValue={event?.status} options={publishOptions} />
      <Field label="Schedule publish at" name="scheduledAt" type="datetime-local" defaultValue={toDateTimeInput(event?.scheduledAt)} />
      <SeoFields title={event?.seoTitle} description={event?.seoDescription} />
      <CheckField label="Feature on homepage" name="featured" defaultChecked={event?.featured} />
      <Button type="submit">{event ? "Save event" : "Create event"}</Button>
    </ActionForm>
  );
}
