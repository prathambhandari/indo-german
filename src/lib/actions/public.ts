"use server";

import { prisma } from "@/lib/db";
import { firstError, text } from "@/lib/form";
import { contactSchema } from "@/lib/validations/cms";

export async function submitContact(
  _: { error?: string; success?: boolean } | null,
  formData: FormData,
) {
  const parsed = contactSchema.safeParse({
    name: text(formData, "name"),
    email: text(formData, "email"),
    subject: text(formData, "subject"),
    message: text(formData, "message"),
    company: text(formData, "company"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (parsed.data.company) return { success: true };

  const { company: _honeypot, ...payload } = parsed.data;
  await prisma.formSubmission.create({
    data: {
      type: "CONTACT",
      ...payload,
    },
  });

  return { success: true };
}
