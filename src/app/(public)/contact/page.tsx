import { ContactForm } from "@/components/public/contact-form";
import { PageIntro } from "@/components/public/page-intro";
import { getSettings } from "@/lib/queries/public";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Write to the Indo-German Film Week team for press, partnerships, or general questions.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto grid max-w-5xl gap-12 px-4 py-12 sm:px-6 md:grid-cols-2">
      <div>
        <PageIntro kicker="Contact" title="Write to us" />
        <p className="text-muted-foreground">{settings.address}</p>
        {settings.contactEmail ? (
          <a href={`mailto:${settings.contactEmail}`} className="mt-3 block underline underline-offset-4">
            {settings.contactEmail}
          </a>
        ) : null}
        {settings.contactPhone ? <p className="mt-2 text-muted-foreground">{settings.contactPhone}</p> : null}
      </div>
      <ContactForm />
    </div>
  );
}
