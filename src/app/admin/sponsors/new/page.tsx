import { getEditions } from "@/lib/queries/admin";
import { SponsorForm } from "@/components/admin/forms/sponsor-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function NewSponsorPage() {
  const editions = await getEditions();
  return (
    <div>
      <PageHeader title="New sponsor" />
      <SponsorForm editions={editions} />
    </div>
  );
}
