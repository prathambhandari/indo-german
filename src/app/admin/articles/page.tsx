import Link from "next/link";
import { deleteArticle } from "@/lib/actions/cms";
import { categoryLabel } from "@/lib/categories";
import { getAdminArticles, getCategories } from "@/lib/queries/admin";
import { DeleteButton } from "@/components/admin/delete-button";
import { PageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function ArticlesAdminPage() {
  const [articles, categories] = await Promise.all([getAdminArticles(), getCategories()]);
  return (
    <div>
      <PageHeader title="Articles" actionHref="/admin/articles/new" actionLabel="Add article" />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Author</TableHead>
            <TableHead>Status</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {articles.map((article) => (
            <TableRow key={article.id}>
              <TableCell>{article.title}</TableCell>
              <TableCell>{categoryLabel(article.category, categories)}</TableCell>
              <TableCell>{article.author?.name ?? "—"}</TableCell>
              <TableCell><StatusBadge status={article.status} /></TableCell>
              <TableCell className="flex justify-end gap-3">
                <Link href={`/admin/articles/${article.id}/edit`} className="text-sm underline">Edit</Link>
                <DeleteButton action={deleteArticle.bind(null, article.id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
