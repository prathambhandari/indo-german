import { getAdminPeople, getAdminVenues, getEditions } from "@/lib/queries/admin";
import { EventForm } from "@/components/admin/forms/event-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function NewEventPage() {
  const [venues, editions, people] = await Promise.all([getAdminVenues(), getEditions(), getAdminPeople()]);
  return (
    <div>
      <PageHeader title="New event" />
      <EventForm venues={venues} editions={editions} people={people} />
    </div>
  );
}
