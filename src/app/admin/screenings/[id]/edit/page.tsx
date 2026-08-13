import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getAdminFilms, getAdminVenues, getEditions } from "@/lib/queries/admin";
import { ScreeningForm } from "@/components/admin/forms/screening-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditScreeningPage({ params }: { params: Promise<{ id: string }> }) {
  const [screening, films, venues, editions] = await Promise.all([
    prisma.screening.findUnique({ where: { id: (await params).id } }),
    getAdminFilms(),
    getAdminVenues(),
    getEditions(),
  ]);
  if (!screening) notFound();
  return (
    <div>
      <PageHeader title="Edit screening" />
      <ScreeningForm screening={screening} films={films} venues={venues} editions={editions} />
    </div>
  );
}
