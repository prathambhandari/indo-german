import { getEditions } from "@/lib/queries/admin";
import { FilmForm } from "@/components/admin/forms/film-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function NewFilmPage() {
  const editions = await getEditions();
  return (
    <div>
      <PageHeader title="New film" />
      <FilmForm editions={editions} />
    </div>
  );
}
