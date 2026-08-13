import { formatDate } from "@/lib/dates";
import { getCurrentEdition, getSettings } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/public/page-intro";
import { RichHtml } from "@/components/public/rich-html";

export const metadata = pageMetadata({
  title: "About",
  description: "Indo-German Film Week is a public festival of Indian and German cinema in New Delhi.",
  path: "/about",
});

export default async function AboutPage() {
  const [settings, edition] = await Promise.all([getSettings(), getCurrentEdition()]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageIntro kicker="About" title={settings.festivalName} description={settings.festivalTagline} />
      {edition ? (
        <div className="rounded-xl border p-6">
          <p className="text-sm text-muted-foreground">{edition.status}</p>
          <h2 className="mt-1 text-2xl font-semibold">{edition.name}</h2>
          <RichHtml html={edition.description} className="mt-3" />
          <p className="mt-4 text-sm text-muted-foreground">
            {formatDate(edition.startDate)} — {formatDate(edition.endDate)}
          </p>
        </div>
      ) : null}
      <div className="prose-festival mt-10 text-lg">
        <p>
          Indo-German Film Week is a public festival of Indian and German cinema. Films, screenings,
          events, people and venues are managed in the CMS. This website presents that archive.
        </p>
        <p>Future editions can be added without rebuilding the site.</p>
      </div>
    </div>
  );
}
