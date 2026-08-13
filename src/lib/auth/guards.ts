import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session.user;
}

export async function requireRole(...roles: Role[]) {
  const user = await requireUser();
  if (!roles.includes(user.role)) {
    redirect("/admin");
  }
  return user;
}

export function canManageUsers(role: Role) {
  return role === Role.SUPER_ADMIN;
}

export function canManageSettings(role: Role) {
  return role === Role.SUPER_ADMIN;
}

export function canPublish(role: Role) {
  return role === Role.SUPER_ADMIN || role === Role.EDITOR;
}

export function canManageContent(role: Role) {
  return role === Role.SUPER_ADMIN || role === Role.EDITOR;
}
