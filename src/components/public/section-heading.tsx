import { NavLink } from "@/components/public/nav-link";

export function SectionHeading({
  eyebrow,
  title,
  href,
  hrefLabel = "See all",
}: {
  eyebrow?: string;
  title: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        {eyebrow ? <p className="mb-1 text-sm text-muted-foreground">{eyebrow}</p> : null}
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      </div>
      {href ? (
        <NavLink href={href} className="text-sm text-muted-foreground underline-offset-4 hover:underline">
          {hrefLabel}
        </NavLink>
      ) : null}
    </div>
  );
}
