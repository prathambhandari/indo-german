import type { Metadata } from "next";
import { requireUser } from "@/lib/auth/guards";
import { AdminSidebar } from "@/components/admin/sidebar";

export const metadata: Metadata = {
  title: "CMS",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="flex min-h-screen flex-col bg-background md:flex-row">
      <AdminSidebar userName={user.name ?? user.email ?? "Admin"} />
      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</div>
      </div>
    </div>
  );
}
