import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminLoading, AdminShell } from "@/components/admin/shell";
import { UsersManager } from "@/components/admin/users-manager";
import { adminFetch, getCurrentUser } from "@/lib/admin/api";

export const metadata = { title: "المستخدمون" };

type UserRow = { id: number; name: string; email: string; role: "admin" | "editor" };

export default function UsersPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminShell>
        <Users />
      </AdminShell>
    </Suspense>
  );
}

async function Users() {
  const me = await getCurrentUser();
  if (me.role !== "admin") redirect("/admin");
  const users = await adminFetch<UserRow[]>("/admin/users");
  return <UsersManager users={users} meId={me.id} />;
}
