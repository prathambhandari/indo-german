import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { HeroForm } from "@/components/admin/forms/hero-form";
import { PageHeader } from "@/components/admin/page-header";

export default async function EditHeroPage({ params }: { params: Promise<{ id: string }> }) {
  const hero = await prisma.homepageHero.findUnique({ where: { id: (await params).id } });
  if (!hero) notFound();
  return (
    <div>
      <PageHeader title={`Edit ${hero.title}`} />
      <HeroForm hero={hero} />
    </div>
  );
}
