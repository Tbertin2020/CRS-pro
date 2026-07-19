import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/reports/")({
  head: () => ({ meta: [{ title: "Reports — CRS" }] }),
  component: ReportsPage,
});

interface ReportRow {
  id: number; title: string; period_start: string; period_end: string;
  cases_count: number; author: string; sector_name: string; cell_name: string | null;
}

function ReportsPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<ReportRow[] | null>(null);
  async function load() { setRows(await api<ReportRow[]>("/reports")); }
  useEffect(() => { load().catch((e) => toast.error(e.message)); }, []);

  async function del(id: number) {
    if (!confirm("Delete this report?")) return;
    try { await api(`/reports/${id}`, { method: "DELETE" }); load(); }
    catch (e: any) { toast.error(e.message); }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-semibold">Reports</h1>
          <p className="text-sm text-muted-foreground">{rows?.length ?? 0} report(s).</p></div>
        <Link to="/reports/new"><Button><Plus className="mr-2 size-4" />New report</Button></Link>
      </div>
      <Card><CardContent className="p-0">
        <Table>
          <TableHeader><TableRow>
            <TableHead>Title</TableHead><TableHead>Period</TableHead>
            <TableHead>Cases</TableHead><TableHead>Author</TableHead>
            <TableHead>Location</TableHead><TableHead className="text-right">Actions</TableHead>
          </TableRow></TableHeader>
          <TableBody>
            {rows && rows.length === 0 && (
              <TableRow><TableCell colSpan={6} className="py-10 text-center text-muted-foreground">No reports yet.</TableCell></TableRow>
            )}
            {rows?.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.title}</TableCell>
                <TableCell className="text-sm">{r.period_start} → {r.period_end}</TableCell>
                <TableCell>{r.cases_count}</TableCell>
                <TableCell>{r.author}</TableCell>
                <TableCell className="text-xs">{r.sector_name}{r.cell_name ? ` / ${r.cell_name}` : ""}</TableCell>
                <TableCell className="space-x-1 text-right">
                  <Link to="/reports/$id" params={{ id: String(r.id) }}>
                    <Button size="icon" variant="ghost"><Eye className="size-4" /></Button>
                  </Link>
                  {user?.role !== "izu" && (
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
