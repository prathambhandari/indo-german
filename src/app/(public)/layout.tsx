import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { getNavigation, getSettings } from "@/lib/queries/public";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [settings, header, footer] = await Promise.all([
    getSettings(),
    getNavigation("HEADER"),
    getNavigation("FOOTER"),
  ]);

  const socials = [
    settings.instagram && { label: "Instagram", href: settings.instagram },
    settings.twitter && { label: "X", href: settings.twitter },
    settings.facebook && { label: "Facebook", href: settings.facebook },
    settings.youtube && { label: "YouTube", href: settings.youtube },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <div className="flex min-h-full flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-100 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shadow"
      >
        Skip to content
      </a>
      <SiteHeader
        festivalName={settings.festivalName}
        items={header}
        ctaLabel={settings.ctaLabel}
        ctaUrl={settings.ctaUrl}
      />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter
        festivalName={settings.festivalName}
        footerText={settings.footerText}
        items={footer}
        email={settings.contactEmail}
        socials={socials}
      />
    </div>
  );
}
