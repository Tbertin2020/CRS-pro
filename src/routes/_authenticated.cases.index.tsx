import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/cases/")({
  head: () => ({ meta: [{ title: "Cases — CRS" }] }),
  component: CasesPage,
});

interface CaseRow {
  id: number; title: string; category: string; status: string;
  occurred_on: string; child_name: string | null; suspect_name: string | null;
  sector_name: string; cell_name: string;
}

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  open: "destructive", under_investigation: "default", referred: "secondary", closed: "outline",
};

function CasesPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<CaseRow[] | null>(null);

  async function load() { setRows(await api<CaseRow[]>("/cases")); }
  useEffect(() => { load().catch((e) => toast.error(e.message)); }, []);

  async function del(id: number) {
    if (!confirm("Delete this case?")) return;
    try { await api(`/cases/${id}`, { method: "DELETE" }); toast.success("Deleted"); load(); }
    catch (e: any) { toast.error(e.message); }
  }

  async function setStatus(id: number, status: string) {
    try { await api(`/cases/${id}/status`, { method: "PATCH", body: { status } }); load(); }
    catch (e: any) { toast.error(e.message); }
  }

  const canManage = user?.role !== "izu";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Cases</h1>
          <p className="text-sm text-muted-foreground">{rows?.length ?? 0} case(s) in your scope.</p>
        </div>
        <Link to="/cases/new"><Button><Plus className="mr-2 size-4" />New case</Button></Link>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead><TableHead>Category</TableHead><TableHead>Status</TableHead>
                <TableHead>Date</TableHead><TableHead>Child</TableHead><TableHead>Suspect</TableHead>
                <TableHead>Location</TableHead><TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows && rows.length === 0 && (
                <TableRow><TableCell colSpan={8} className="py-10 text-center text-muted-foreground">No cases yet.</TableCell></TableRow>
              )}
              {rows?.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.title}</TableCell>
                  <TableCell className="capitalize">{r.category.replaceAll("_", " ")}</TableCell>
                  <TableCell>
                    {canManage ? (
                      <select className="rounded border bg-background px-2 py-1 text-xs" value={r.status} onChange={(e) => setStatus(r.id, e.target.value)}>
                        <option value="open">open</option><option value="under_investigation">under investigation</option>
                        <option value="referred">referred</option><option value="closed">closed</option>
                      </select>
                    ) : <Badge variant={statusVariant[r.status] ?? "default"}>{r.status.replaceAll("_", " ")}</Badge>}
                  </TableCell>
                  <TableCell>{r.occurred_on}</TableCell>
                  <TableCell>{r.child_name ?? "—"}</TableCell>
                  <TableCell>{r.suspect_name ?? "—"}</TableCell>
                  <TableCell className="text-xs">{r.sector_name} / {r.cell_name}</TableCell>
                  <TableCell className="text-right">
                    {canManage && <Button size="icon" variant="ghost" onClick={() => del(r.id)}><Trash2 className="size-4" /></Button>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
