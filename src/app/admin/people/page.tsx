import Link from "next/link";
import { deletePerson } from "@/lib/actions/cms";
import { getAdminPeople } from "@/lib/queries/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function PeopleAdminPage() {
  const people = await getAdminPeople();
  return (
    <div>
      <PageHeader title="People" actionHref="/admin/people/new" actionLabel="Add person" />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {people.map((person) => (
            <TableRow key={person.id}>
              <TableCell>{person.name}</TableCell>
              <TableCell>{person.role}</TableCell>
              <TableCell><StatusBadge status={person.status} /></TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/people/${person.id}/edit`} className="text-sm underline">Edit</Link>
                <DeleteButton action={deletePerson.bind(null, person.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
