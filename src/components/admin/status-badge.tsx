import { Badge } from "@/components/ui/badge";
import { publishStatusLabels } from "@/lib/labels";

export function StatusBadge({ status }: { status: keyof typeof publishStatusLabels | string }) {
  const label = publishStatusLabels[status as keyof typeof publishStatusLabels] ?? status;
  const variant =
    status === "PUBLISHED" ? "default" : status === "DRAFT" ? "secondary" : status === "SCHEDULED" ? "outline" : "secondary";
  return <Badge variant={variant}>{label}</Badge>;
}
