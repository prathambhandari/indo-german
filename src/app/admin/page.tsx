import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/admin/status-badge";
import { getDashboardStats } from "@/lib/queries/admin";

const actions = [
  { href: "/admin/films/new", label: "Add film" },
  { href: "/admin/screenings/new", label: "Add screening" },
  { href: "/admin/events/new", label: "Add event" },
  { href: "/admin/articles/new", label: "Add article" },
  { href: "/admin/people/new", label: "Add person" },
  { href: "/admin/venues/new", label: "Add venue" },
];

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();
  const cards = [
    ["Films", stats.films],
    ["Events", stats.events],
    ["Articles", stats.articles],
    ["Guests", stats.people],
    ["Venues", stats.venues],
    ["Upcoming screenings", stats.upcomingScreenings],
    ["Scheduled articles", stats.scheduledArticles],
  ] as const;

  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-muted-foreground">Festival content at a glance.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value]) => (
          <Card key={label}>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-semibold">{value}</CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {actions.map((action) => (
          <Button key={action.href} variant="outline" size="sm" nativeButton={false} render={<Link href={action.href} />}>
            {action.label}
          </Button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Draft articles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.drafts.length ? (
              stats.drafts.map((article) => (
                <Link key={article.id} href={`/admin/articles/${article.id}/edit`} className="flex items-center justify-between text-sm">
                  <span>{article.title}</span>
                  <StatusBadge status={article.status} />
                </Link>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No drafts.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Needs review</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.review.length ? (
              stats.review.map((article) => (
                <Link key={article.id} href={`/admin/articles/${article.id}/edit`} className="flex items-center justify-between text-sm">
                  <span>{article.title}</span>
                  <StatusBadge status={article.status} />
                </Link>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">Nothing waiting for review.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
