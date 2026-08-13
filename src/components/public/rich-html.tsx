import { sanitizeHtml } from "@/lib/html";
import { cn } from "@/lib/utils";

export function RichHtml({
  html,
  className,
}: {
  html?: string | null;
  className?: string;
}) {
  const content = sanitizeHtml(html);
  if (!content) return null;

  return (
    <div
      className={cn("prose-festival text-lg", className)}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
