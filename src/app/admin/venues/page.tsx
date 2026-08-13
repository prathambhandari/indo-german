import Link from "next/link";
import { deleteVenue } from "@/lib/actions/cms";
import { getAdminVenues } from "@/lib/queries/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function VenuesAdminPage() {
  const venues = await getAdminVenues();
  return (
    <div>
      <PageHeader title="Venues" actionHref="/admin/venues/new" actionLabel="Add venue" />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>City</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {venues.map((venue) => (
            <TableRow key={venue.id}>
              <TableCell>{venue.name}</TableCell>
              <TableCell>{venue.city}</TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/venues/${venue.id}/edit`} className="text-sm underline">Edit</Link>
                <DeleteButton action={deleteVenue.bind(null, venue.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
