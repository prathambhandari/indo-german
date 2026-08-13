import Link from "next/link";
import { deleteEvent } from "@/lib/actions/cms";
import { getAdminEvents } from "@/lib/queries/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function EventsAdminPage() {
  const events = await getAdminEvents();
  return (
    <div>
      <PageHeader title="Events" actionHref="/admin/events/new" actionLabel="Add event" />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Venue</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => (
            <TableRow key={event.id}>
              <TableCell>{event.title}</TableCell>
              <TableCell>{event.venue?.name ?? "—"}</TableCell>
              <TableCell><StatusBadge status={event.status} /></TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/events/${event.id}/edit`} className="text-sm underline">Edit</Link>
                <DeleteButton action={deleteEvent.bind(null, event.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
