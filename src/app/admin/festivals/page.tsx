import Link from "next/link";
import { deleteFestival } from "@/lib/actions/cms";
import { festivalStatusLabels } from "@/lib/labels";
import { getEditions } from "@/lib/queries/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function FestivalsPage() {
  const festivals = await getEditions();

  return (
    <div>
      <PageHeader title="Festival editions" actionHref="/admin/festivals/new" actionLabel="Add edition" />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Year</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {festivals.map((festival) => (
            <TableRow key={festival.id}>
              <TableCell>{festival.name}</TableCell>
              <TableCell>{festival.year}</TableCell>
              <TableCell>{festivalStatusLabels[festival.status]}</TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/festivals/${festival.id}/edit`} className="text-sm underline">
                  Edit
                </Link>
                <DeleteButton action={deleteFestival.bind(null, festival.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
