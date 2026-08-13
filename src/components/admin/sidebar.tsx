"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  Clapperboard,
  FileText,
  Home,
  ImageIcon,
  LayoutDashboard,
  MapPin,
  Menu,
  Settings,
  Sparkles,
  Tags,
  Ticket,
  Users,
  UserRound,
  Handshake,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/festivals", label: "Festivals", icon: Sparkles },
  { href: "/admin/films", label: "Films", icon: Clapperboard },
  { href: "/admin/screenings", label: "Screenings", icon: Ticket },
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/articles", label: "Articles", icon: FileText },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/people", label: "People", icon: UserRound },
  { href: "/admin/venues", label: "Venues", icon: MapPin },
  { href: "/admin/sponsors", label: "Sponsors", icon: Handshake },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/homepage", label: "Homepage", icon: Home },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/users", label: "Users", icon: Users },
];

function SidebarNav({
  userName,
  pathname,
  onNavigate,
}: {
  userName: string;
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className="px-5 py-5">
        <Link href="/admin" onClick={onNavigate} className="text-sm font-semibold tracking-tight">
          IGFW CMS
        </Link>
        <p className="mt-1 text-xs text-muted-foreground">{userName}</p>
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
        {links.map((link) => {
          const active = pathname === link.href || (link.href !== "/admin" && pathname.startsWith(link.href));
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
                active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60",
              )}
            >
              <Icon className="size-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="space-y-2 border-t p-3">
        <Button variant="outline" size="sm" className="w-full" nativeButton={false} render={<Link href="/" />}>
          View site
        </Button>
        <form action={logoutAction}>
          <Button type="submit" variant="ghost" size="sm" className="w-full">
            Sign out
          </Button>
        </form>
      </div>
    </>
  );
}

export function AdminSidebar({ userName }: { userName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="flex items-center justify-between border-b px-4 py-3 md:hidden">
        <Link href="/admin" className="text-sm font-semibold tracking-tight">
          IGFW CMS
        </Link>
        <Button type="button" variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="size-5" />
        </Button>
      </div>
      <aside className="hidden w-64 shrink-0 flex-col border-r bg-sidebar md:flex">
        <SidebarNav userName={userName} pathname={pathname} />
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="flex w-72 flex-col p-0">
          <SheetTitle className="sr-only">Admin menu</SheetTitle>
          <SidebarNav userName={userName} pathname={pathname} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
}
