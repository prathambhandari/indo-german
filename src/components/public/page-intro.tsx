import Link from "next/link";

export function PageIntro({
  kicker,
  title,
  description,
}: {
  kicker?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10">
      {kicker ? <p className="text-sm text-muted-foreground">{kicker}</p> : null}
      <h1 className="mt-1 text-4xl font-semibold tracking-tight">{title}</h1>
      {description ? <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-xl border border-dashed p-10 text-center">
      <p className="font-medium">{title}</p>
      {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={
        active
          ? "rounded-full bg-primary px-3 py-1.5 text-sm text-primary-foreground"
          : "rounded-full border px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted"
      }
    >
      {children}
    </Link>
  );
}
