import { createUser, deleteUser } from "@/lib/actions/cms";
import { requireRole } from "@/lib/auth/guards";
import { roleLabels } from "@/lib/labels";
import { prisma } from "@/lib/db";
import { ActionForm } from "@/components/admin/action-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { Field, SelectField } from "@/components/admin/field";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function UsersPage() {
  const current = await requireRole("SUPER_ADMIN");
  const users = await prisma.user.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <div className="space-y-10">
      <PageHeader title="Users" description="Super admins, editors, and authors." />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{roleLabels[user.role]}</TableCell>
              <TableCell className="text-right">
                {user.id !== current.id ? <DeleteButton action={deleteUser.bind(null, user.id)} /> : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div>
        <h2 className="mb-4 text-lg font-semibold">Add user</h2>
        <ActionForm action={createUser} className="max-w-xl">
          <Field label="Name" name="name" required minLength={2} maxLength={80} />
          <Field label="Email" name="email" type="email" required />
          <Field label="Password" name="password" type="password" required minLength={8} maxLength={72} hint="At least 8 characters." />
          <SelectField
            label="Role"
            name="role"
            defaultValue="EDITOR"
            options={Object.entries(roleLabels).map(([value, label]) => ({ value, label }))}
          />
          <Button type="submit">Create user</Button>
        </ActionForm>
      </div>
    </div>
  );
}
