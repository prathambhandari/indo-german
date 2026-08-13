"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { navTransitionTypes } from "@/lib/nav-transition";

export function NavLink({ href, transitionTypes, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const target = typeof href === "string" ? href : href.pathname || "/";
  const types = transitionTypes ?? navTransitionTypes(pathname, target);

  return <Link href={href} transitionTypes={types.length ? types : undefined} {...props} />;
}
