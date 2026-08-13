import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { FestivalForm } from "@/components/admin/forms/festival-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditFestivalPage({ params }: { params: Promise<{ id: string }> }) {
  const festival = await prisma.festivalEdition.findUnique({ where: { id: (await params).id } });
  if (!festival) notFound();
  return (
    <div>
      <PageHeader title={`Edit ${festival.name}`} />
      <FestivalForm festival={festival} />
    </div>
  );
}
