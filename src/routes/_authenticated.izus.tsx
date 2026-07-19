import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle2, Ban, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/izus")({
  head: () => ({ meta: [{ title: "IZU accounts — CRS" }] }),
  component: IzusPage,
});

interface UserRow {
  id: number; full_name: string; username: string; email: string;
  role: string; status: string; sector_name: string | null; cell_name: string | null;
}

function IzusPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<UserRow[] | null>(null);
  async function load() { setRows(await api<UserRow[]>("/users")); }
  useEffect(() => { load().catch((e) => toast.error(e.message)); }, []);

  async function setStatus(id: number, status: string) {
    try { await api(`/users/${id}/status`, { method: "PATCH", body: { status } }); toast.success("Updated"); load(); }
    catch (e: any) { toast.error(e.message); }
  }
  async function del(id: number) {
    if (!confirm("Delete this account?")) return;
    try { await api(`/users/${id}`, { method: "DELETE" }); load(); }
    catch (e: any) { toast.error(e.message); }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">IZU accounts</h1>
      <Card><CardContent className="p-0">
        <Table>
          <TableHeader><TableRow>
            <TableHead>Name</TableHead><TableHead>Username</TableHead><TableHead>Email</TableHead>
            <TableHead>Role</TableHead><TableHead>Status</TableHead>
            <TableHead>Location</TableHead><TableHead className="text-right">Actions</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {rows && rows.length === 0 && <TableRow><TableCell colSpan={7} className="py-8 text-center text-muted-foreground">No accounts.</TableCell></TableRow>}
            {rows?.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.full_name}</TableCell>
                <TableCell>{r.username}</TableCell>
                <TableCell>{r.email}</TableCell>
                <TableCell><Badge variant="outline" className="uppercase">{r.role}</Badge></TableCell>
                <TableCell>
                  <Badge variant={r.status === "active" ? "default" : r.status === "pending" ? "secondary" : "destructive"}>{r.status}</Badge>
                </TableCell>
                <TableCell className="text-xs">{r.sector_name ?? "—"}{r.cell_name ? ` / ${r.cell_name}` : ""}</TableCell>
                <TableCell className="space-x-1 text-right">
                  {r.status !== "active" && (
                    <Button size="sm" variant="outline" onClick={() => setStatus(r.id, "active")}>
                      <CheckCircle2 className="mr-1 size-4" />Approve
                    </Button>
                  )}
                  {r.status === "active" && (
                    <Button size="sm" variant="outline" onClick={() => setStatus(r.id, "inactive")}>
                      <Ban className="mr-1 size-4" />Deactivate
                    </Button>
                  )}
                  {user?.role === "admin" && r.role !== "admin" && (
                    <Button size="icon" variant="ghost" onClick={() => del(r.id)}><Trash2 className="size-4" /></Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent></Card>
    </div>
  );
}
