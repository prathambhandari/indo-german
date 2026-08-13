import { ViewTransition } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function PublicLoading() {
  return (
    <ViewTransition exit="slide-down" default="none">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-12 sm:px-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-80" />
        <div className="grid gap-6 sm:grid-cols-3">
          <Skeleton className="aspect-2/3 rounded-xl" />
          <Skeleton className="aspect-2/3 rounded-xl" />
          <Skeleton className="aspect-2/3 rounded-xl" />
        </div>
      </div>
    </ViewTransition>
  );
}
