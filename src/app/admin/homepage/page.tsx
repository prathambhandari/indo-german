import Link from "next/link";
import { prisma } from "@/lib/db";
import { deleteHero } from "@/lib/actions/cms";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function HomepageAdminPage() {
  const slides = await prisma.homepageHero.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <div>
      <PageHeader
        title="Homepage hero"
        description="Each active slide appears in the homepage carousel and rotates on a timer you set."
        actionHref="/admin/homepage/new"
        actionLabel="Add slide"
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {slides.map((slide) => (
            <TableRow key={slide.id}>
              <TableCell>{slide.sortOrder}</TableCell>
              <TableCell>{slide.title}</TableCell>
              <TableCell>{slide.durationSeconds}s</TableCell>
              <TableCell>{slide.active ? "Active" : "Hidden"}</TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/homepage/${slide.id}/edit`} className="text-sm underline">
                  Edit
                </Link>
                <DeleteButton action={deleteHero.bind(null, slide.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {!slides.length ? (
        <p className="mt-6 text-sm text-muted-foreground">No hero slides yet. Add one to populate the homepage.</p>
      ) : null}
    </div>
  );
}
