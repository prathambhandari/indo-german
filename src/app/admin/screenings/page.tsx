import Link from "next/link";
import { deleteScreening } from "@/lib/actions/cms";
import { formatDate, formatTime } from "@/lib/dates";
import { getAdminScreenings } from "@/lib/queries/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function ScreeningsPage() {
  const screenings = await getAdminScreenings();
  return (
    <div>
      <PageHeader title="Screenings" actionHref="/admin/screenings/new" actionLabel="Add screening" />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Film</TableHead>
            <TableHead>Venue</TableHead>
            <TableHead>When</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {screenings.map((screening) => (
            <TableRow key={screening.id}>
              <TableCell>{screening.film.title}</TableCell>
              <TableCell>{screening.venue.name}</TableCell>
              <TableCell>
                {formatDate(screening.date)} · {formatTime(screening.startTime)}
              </TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/screenings/${screening.id}/edit`} className="text-sm underline">Edit</Link>
                <DeleteButton action={deleteScreening.bind(null, screening.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
