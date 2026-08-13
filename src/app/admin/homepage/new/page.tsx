import { HeroForm } from "@/components/admin/forms/hero-form";
import { PageHeader } from "@/components/admin/page-header";

export default function NewHeroPage() {
  return (
    <div>
      <PageHeader title="New hero slide" description="This slide will rotate in the homepage carousel." />
      <HeroForm />
    </div>
  );
}
