import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getAdminPeople, getAdminVenues, getEditions } from "@/lib/queries/admin";
import { EventForm } from "@/components/admin/forms/event-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const event = await prisma.event.findUnique({
    where: { id: (await params).id },
    include: { people: true },
  });
  if (!event) notFound();
  const [venues, editions, people] = await Promise.all([getAdminVenues(), getEditions(), getAdminPeople()]);
  return (
    <div>
      <PageHeader title={`Edit ${event.title}`} />
      <EventForm
        event={event}
        venues={venues}
        editions={editions}
        people={people}
        selectedPersonIds={event.people.map((link) => link.personId)}
      />
    </div>
  );
}
