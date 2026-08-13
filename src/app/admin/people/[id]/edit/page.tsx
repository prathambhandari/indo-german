import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getEditions } from "@/lib/queries/admin";
import { PersonForm } from "@/components/admin/forms/person-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditPersonPage({ params }: { params: Promise<{ id: string }> }) {
  const [person, editions] = await Promise.all([
    prisma.person.findUnique({ where: { id: (await params).id } }),
    getEditions(),
  ]);
  if (!person) notFound();
  return (
    <div>
      <PageHeader title={`Edit ${person.name}`} />
      <PersonForm person={person} editions={editions} />
    </div>
  );
}
