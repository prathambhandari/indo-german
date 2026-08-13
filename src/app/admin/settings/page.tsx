import { updateSettings } from "@/lib/actions/cms";
import { requireRole } from "@/lib/auth/guards";
import { getSettings } from "@/lib/queries/public";
import { ActionForm } from "@/components/admin/action-form";
import { AreaField, Field } from "@/components/admin/field";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";

export default async function SettingsPage() {
  await requireRole("SUPER_ADMIN");
  const settings = await getSettings();

  return (
    <div>
      <PageHeader title="Site settings" description="Global festival details used across the public site." />
      <ActionForm action={updateSettings} className="max-w-2xl">
        <Field label="Festival name" name="festivalName" defaultValue={settings.festivalName} required maxLength={120} />
        <AreaField label="Tagline" name="festivalTagline" defaultValue={settings.festivalTagline} rows={2} maxLength={200} />
        <Field label="Contact email" name="contactEmail" type="email" defaultValue={settings.contactEmail} />
        <Field label="Contact phone" name="contactPhone" type="tel" defaultValue={settings.contactPhone} />
        <AreaField label="Address" name="address" defaultValue={settings.address} rows={2} maxLength={200} />
        <Field label="Instagram" name="instagram" type="url" defaultValue={settings.instagram} />
        <Field label="X / Twitter" name="twitter" type="url" defaultValue={settings.twitter} />
        <Field label="Facebook" name="facebook" type="url" defaultValue={settings.facebook} />
        <Field label="YouTube" name="youtube" type="url" defaultValue={settings.youtube} />
        <Field label="Default SEO title" name="defaultSeoTitle" defaultValue={settings.defaultSeoTitle} maxLength={70} hint="Up to 70 characters." />
        <AreaField label="Default SEO description" name="defaultSeoDescription" defaultValue={settings.defaultSeoDescription} rows={3} maxLength={160} hint="Up to 160 characters." />
        <Field label="Default share image URL" name="defaultOgImage" type="url" defaultValue={settings.defaultOgImage} />
        <AreaField label="Footer text" name="footerText" defaultValue={settings.footerText} rows={3} maxLength={400} />
        <Field label="Header CTA label" name="ctaLabel" defaultValue={settings.ctaLabel} maxLength={40} />
        <Field label="Header CTA URL" name="ctaUrl" defaultValue={settings.ctaUrl} />
        <Button type="submit">Save settings</Button>
      </ActionForm>
    </div>
  );
}
