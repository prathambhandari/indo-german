import { PageIntro } from "@/components/public/page-intro";
import { getSettings } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Press",
  description: "Press contacts and accreditation information for Indo-German Film Week.",
  path: "/press",
});

export default async function PressPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageIntro
        kicker="Media"
        title="Press"
        description="Accreditation, stills, and festival information are available from the press desk."
      />
      <div className="rounded-xl border p-6">
        <p className="text-sm text-muted-foreground">Press contact</p>
        <a href={`mailto:${settings.contactEmail}`} className="mt-2 block underline underline-offset-4">
          {settings.contactEmail}
        </a>
        <p className="mt-4 text-sm text-muted-foreground">{settings.address}</p>
      </div>
    </div>
  );
}
