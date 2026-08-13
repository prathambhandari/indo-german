import Link from "next/link";
import { deleteFilm } from "@/lib/actions/cms";
import { getAdminFilms } from "@/lib/queries/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function FilmsAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const films = (await getAdminFilms()).filter((film) => {
    if (!q) return true;
    const haystack = `${film.title} ${film.director} ${film.status}`.toLowerCase();
    return haystack.includes(q.toLowerCase());
  });

  return (
    <div>
      <PageHeader title="Films" actionHref="/admin/films/new" actionLabel="Add film" />
      <form className="mb-4 max-w-sm">
        <Input name="q" defaultValue={q} placeholder="Filter by title, director, or status" className="h-10" />
      </form>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Director</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {films.map((film) => (
            <TableRow key={film.id}>
              <TableCell>{film.title}</TableCell>
              <TableCell>{film.director}</TableCell>
              <TableCell><StatusBadge status={film.status} /></TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/films/${film.id}/edit`} className="text-sm underline">Edit</Link>
                <DeleteButton action={deleteFilm.bind(null, film.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {!films.length ? <p className="mt-6 text-sm text-muted-foreground">No films match this filter.</p> : null}
    </div>
  );
}
