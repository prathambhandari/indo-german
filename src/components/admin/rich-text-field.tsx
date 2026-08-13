"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const RichTextEditor = dynamic(
  () => import("@/components/admin/rich-text-editor").then((mod) => mod.RichTextEditor),
  { ssr: false, loading: () => <Skeleton className="h-64 w-full" /> },
);

export function RichTextField({
  name,
  defaultValue,
  placeholder,
}: {
  name: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  return <RichTextEditor name={name} defaultValue={defaultValue} placeholder={placeholder} />;
}
