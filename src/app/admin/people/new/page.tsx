import { getEditions } from "@/lib/queries/admin";
import { PersonForm } from "@/components/admin/forms/person-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function NewPersonPage() {
  const editions = await getEditions();
  return (
    <div>
      <PageHeader title="New person" />
      <PersonForm editions={editions} />
    </div>
  );
}
