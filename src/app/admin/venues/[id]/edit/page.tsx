import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getEditions } from "@/lib/queries/admin";
import { VenueForm } from "@/components/admin/forms/venue-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditVenuePage({ params }: { params: Promise<{ id: string }> }) {
  const [venue, editions] = await Promise.all([
    prisma.venue.findUnique({ where: { id: (await params).id } }),
    getEditions(),
  ]);
  if (!venue) notFound();
  return (
    <div>
      <PageHeader title={`Edit ${venue.name}`} />
      <VenueForm venue={venue} editions={editions} />
    </div>
  );
}
