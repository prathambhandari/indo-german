import { getEditions } from "@/lib/queries/admin";
import { VenueForm } from "@/components/admin/forms/venue-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function NewVenuePage() {
  const editions = await getEditions();
  return (
    <div>
      <PageHeader title="New venue" />
      <VenueForm editions={editions} />
    </div>
  );
}
