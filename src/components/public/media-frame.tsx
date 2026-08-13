import { ViewTransition } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function MediaFrame({
  src,
  alt,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  transitionName,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  transitionName?: string;
}) {
  const frame = (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt || "Festival image"}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          quality={75}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-muted" aria-hidden />
      )}
    </div>
  );

  if (!transitionName) return frame;

  return (
    <ViewTransition name={transitionName} share="morph" default="none">
      {frame}
    </ViewTransition>
  );
}
