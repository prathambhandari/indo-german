import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function SearchForm({
  defaultValue,
  className,
}: {
  defaultValue?: string;
  className?: string;
}) {
  return (
    <form action="/search" role="search" className={className}>
      <label htmlFor="site-search" className="sr-only">
        Search the festival
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id="site-search"
          name="q"
          type="search"
          defaultValue={defaultValue}
          placeholder="Search films, events, people…"
          className="h-9 pl-8"
        />
      </div>
    </form>
  );
}
