"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/public/nav-link";
import { SearchForm } from "@/components/public/search-form";

type NavItem = { id: string; label: string; href: string };

export function SiteHeader({
  festivalName,
  items,
  ctaLabel,
  ctaUrl,
}: {
  festivalName: string;
  items: NavItem[];
  ctaLabel: string;
  ctaUrl: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md" style={{ viewTransitionName: "site-header" }}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <NavLink href="/" className="shrink-0 text-sm font-semibold tracking-tight">
          {festivalName}
        </NavLink>
        <nav className="hidden flex-1 items-center gap-5 lg:flex" aria-label="Primary">
          {items
            .filter((item) => item.href !== "/")
            .map((item) => (
              <NavLink
                key={item.id}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </NavLink>
            ))}
        </nav>
        <div className="ml-auto hidden w-56 lg:block">
          <SearchForm />
        </div>
        <Button size="sm" className="hidden lg:inline-flex" nativeButton={false} render={<NavLink href={ctaUrl} />}>
          {ctaLabel}
        </Button>
        <button
          type="button"
          className="ml-auto inline-flex size-10 items-center justify-center lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav className="space-y-4 border-t px-4 py-4 lg:hidden" aria-label="Mobile">
          <SearchForm />
          {items.map((item) => (
            <NavLink key={item.id} href={item.href} className="block py-1 text-sm" onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <Button className="w-full" nativeButton={false} render={<NavLink href={ctaUrl} />}>
            {ctaLabel}
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
