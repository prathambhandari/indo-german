import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getEditions } from "@/lib/queries/admin";
import { SponsorForm } from "@/components/admin/forms/sponsor-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditSponsorPage({ params }: { params: Promise<{ id: string }> }) {
  const [sponsor, editions] = await Promise.all([
    prisma.sponsor.findUnique({ where: { id: (await params).id } }),
    getEditions(),
  ]);
  if (!sponsor) notFound();
  return (
    <div>
      <PageHeader title={`Edit ${sponsor.name}`} />
      <SponsorForm sponsor={sponsor} editions={editions} />
    </div>
  );
}
