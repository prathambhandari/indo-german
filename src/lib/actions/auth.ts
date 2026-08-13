"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";
import { firstError, text } from "@/lib/form";
import { loginSchema } from "@/lib/validations/cms";

export async function loginAction(
  _: { error?: string } | null,
  formData: FormData,
) {
  const parsed = loginSchema.safeParse({
    email: text(formData, "email"),
    password: String(formData.get("password") ?? ""),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo: "/admin",
    });
    return null;
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Invalid email or password." };
    }
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/login" });
}
