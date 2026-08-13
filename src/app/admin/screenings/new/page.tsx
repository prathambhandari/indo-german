import { getAdminFilms, getAdminVenues, getEditions } from "@/lib/queries/admin";
import { ScreeningForm } from "@/components/admin/forms/screening-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function NewScreeningPage() {
  const [films, venues, editions] = await Promise.all([getAdminFilms(), getAdminVenues(), getEditions()]);
  return (
    <div>
      <PageHeader title="New screening" />
      <ScreeningForm films={films} venues={venues} editions={editions} />
    </div>
  );
}
