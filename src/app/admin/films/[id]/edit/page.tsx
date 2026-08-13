import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getEditions } from "@/lib/queries/admin";
import { FilmForm } from "@/components/admin/forms/film-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditFilmPage({ params }: { params: Promise<{ id: string }> }) {
  const [film, editions] = await Promise.all([
    prisma.film.findUnique({ where: { id: (await params).id } }),
    getEditions(),
  ]);
  if (!film) notFound();
  return (
    <div>
      <PageHeader title={`Edit ${film.title}`} />
      <FilmForm film={film} editions={editions} />
    </div>
  );
}
