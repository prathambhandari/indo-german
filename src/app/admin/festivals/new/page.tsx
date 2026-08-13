import { FestivalForm } from "@/components/admin/forms/festival-form";
import { PageHeader } from "@/components/admin/page-header";

export default function NewFestivalPage() {
  return (
    <div>
      <PageHeader title="New festival edition" />
      <FestivalForm />
    </div>
  );
}
