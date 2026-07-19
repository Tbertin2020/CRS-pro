import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/suspects")({
  head: () => ({ meta: [{ title: "Suspects — CRS" }] }),
  component: SuspectsPage,
});

interface Row {
  id: number; full_name: string; gender: string; national_id: string | null;
  phone: string | null; relation_to_child: string | null;
  sector_name: string; cell_name: string;
}

function SuspectsPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [f, setF] = useState({ full_name: "", gender: "male", national_id: "", phone: "", address: "", relation_to_child: "" });
  const [busy, setBusy] = useState(false);

  async function load() { setRows(await api<Row[]>("/suspects")); }
  useEffect(() => { load().catch((e) => toast.error(e.message)); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try { await api("/suspects", { method: "POST", body: f });
      toast.success("Suspect recorded");
      setF({ full_name: "", gender: "male", national_id: "", phone: "", address: "", relation_to_child: "" });
      load();
    } catch (e: any) { toast.error(e.message); } finally { setBusy(false); }
  }

  async function del(id: number) {
    if (!confirm("Delete this suspect?")) return;
    try { await api(`/suspects/${id}`, { method: "DELETE" }); load(); } catch (e: any) { toast.error(e.message); }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Suspects</h1>
        <Card><CardContent className="p-0">
          <Table>
            <TableHeader><TableRow>
              <TableHead>Name</TableHead><TableHead>Gender</TableHead>
              <TableHead>National ID</TableHead><TableHead>Phone</TableHead>
              <TableHead>Relation</TableHead><TableHead>Location</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {rows && rows.length === 0 && <TableRow><TableCell colSpan={7} className="py-8 text-center text-muted-foreground">No suspects recorded yet.</TableCell></TableRow>}
              {rows?.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.full_name}</TableCell>
                  <TableCell className="capitalize">{r.gender}</TableCell>
                  <TableCell>{r.national_id ?? "—"}</TableCell>
                  <TableCell>{r.phone ?? "—"}</TableCell>
                  <TableCell>{r.relation_to_child ?? "—"}</TableCell>
                  <TableCell className="text-xs">{r.sector_name} / {r.cell_name}</TableCell>
                  <TableCell className="text-right">
                    {user?.role !== "izu" && <Button size="icon" variant="ghost" onClick={() => del(r.id)}><Trash2 className="size-4" /></Button>}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Record suspect</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={add} className="space-y-3">
            <div><Label>Full name</Label><Input value={f.full_name} onChange={(e) => setF({ ...f, full_name: e.target.value })} required /></div>
            <div><Label>Gender</Label>
              <Select value={f.gender} onValueChange={(v) => setF({ ...f, gender: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem></SelectContent>
              </Select>
            </div>
            <div><Label>National ID</Label><Input value={f.national_id} onChange={(e) => setF({ ...f, national_id: e.target.value })} /></div>
            <div><Label>Phone</Label><Input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
            <div><Label>Relation to child</Label><Input value={f.relation_to_child} onChange={(e) => setF({ ...f, relation_to_child: e.target.value })} /></div>
            <div><Label>Address</Label><Input value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} /></div>
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Saving…" : "Record"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
