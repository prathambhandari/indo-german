"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { auth } from "@/auth";
import { canManageContent } from "@/lib/auth/guards";
import { text } from "@/lib/form";

export async function createMedia(
  _: { error?: string } | null,
  formData: FormData,
) {
  const session = await auth();
  if (!session?.user || !canManageContent(session.user.role)) {
    return { error: "You cannot upload media." };
  }

  const file = formData.get("file");
  const altText = text(formData, "altText");
  const caption = text(formData, "caption");
  let url = text(formData, "url");
  let filename = text(formData, "filename") || "media";
  let type = "image";
  let size = 0;

  if (file instanceof File && file.size > 0) {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/svg+xml", "application/pdf", "video/mp4"];
    if (!allowed.includes(file.type)) return { error: "Unsupported file type." };
    if (file.size > 12 * 1024 * 1024) return { error: "File is larger than 12MB." };
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "")}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(uploadDir, safeName), buffer);
    url = `/uploads/${safeName}`;
    filename = file.name;
    type = file.type;
    size = file.size;
  }

  if (!url) return { error: "Add a file or a URL." };

  await prisma.media.create({
    data: {
      filename,
      url,
      type,
      size,
      altText,
      caption,
      uploadedBy: session.user.id,
    },
  });

  revalidatePath("/admin/media");
  redirect("/admin/media");
}

export async function deleteMedia(id: string) {
  const session = await auth();
  if (!session?.user || !canManageContent(session.user.role)) return;
  await prisma.media.delete({ where: { id } });
  revalidatePath("/admin/media");
  redirect("/admin/media");
}
