import { NavLink } from "@/components/public/nav-link";

type NavItem = { id: string; label: string; href: string };

export function SiteFooter({
  festivalName,
  footerText,
  items,
  email,
  socials,
}: {
  festivalName: string;
  footerText: string;
  items: NavItem[];
  email: string;
  socials: { label: string; href: string }[];
}) {
  return (
    <footer className="mt-auto border-t" style={{ viewTransitionName: "site-footer" }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-semibold">{festivalName}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{footerText}</p>
        </div>
        <div>
          <p className="text-sm font-medium">Navigate</p>
          <ul className="mt-3 space-y-2">
            {items.map((item) => (
              <li key={item.id}>
                <NavLink href={item.href} className="text-sm text-muted-foreground hover:text-foreground">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Contact</p>
          {email ? (
            <a href={`mailto:${email}`} className="mt-3 block text-sm text-muted-foreground hover:text-foreground">
              {email}
            </a>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-sm text-muted-foreground hover:text-foreground"
                target="_blank"
                rel="noreferrer"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
