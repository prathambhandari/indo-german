import Link from "next/link";
import { deleteSponsor } from "@/lib/actions/cms";
import { sponsorTierLabels } from "@/lib/labels";
import { getAdminSponsors } from "@/lib/queries/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function SponsorsPage() {
  const sponsors = await getAdminSponsors();
  return (
    <div>
      <PageHeader title="Sponsors" actionHref="/admin/sponsors/new" actionLabel="Add sponsor" />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Tier</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {sponsors.map((sponsor) => (
            <TableRow key={sponsor.id}>
              <TableCell>{sponsor.name}</TableCell>
              <TableCell>{sponsorTierLabels[sponsor.tier]}</TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/sponsors/${sponsor.id}/edit`} className="text-sm underline">Edit</Link>
                <DeleteButton action={deleteSponsor.bind(null, sponsor.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
