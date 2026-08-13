import { createMedia, deleteMedia } from "@/lib/actions/media";
import { prisma } from "@/lib/db";
import { ActionForm } from "@/components/admin/action-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { Field } from "@/components/admin/field";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default async function MediaPage() {
  const assets = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-10">
      <PageHeader title="Media library" description="Upload a file or save an external URL. Use the URL in posters, covers, and heroes." />
      <ActionForm action={createMedia} className="max-w-xl" encType="multipart/form-data">
        <div className="space-y-2">
          <Label htmlFor="file">File</Label>
          <Input id="file" name="file" type="file" />
        </div>
        <Field label="Or URL" name="url" />
        <Field label="Alt text" name="altText" />
        <Field label="Caption" name="caption" />
        <Button type="submit">Add media</Button>
      </ActionForm>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((asset) => (
          <div key={asset.id} className="rounded-xl border p-4">
            <p className="truncate text-sm font-medium">{asset.filename}</p>
            <p className="mt-1 break-all text-xs text-muted-foreground">{asset.url}</p>
            <p className="mt-2 text-xs">{asset.altText || "No alt text"}</p>
            <div className="mt-3">
              <DeleteButton action={deleteMedia.bind(null, asset.id)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
