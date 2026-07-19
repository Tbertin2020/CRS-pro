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

export const Route = createFileRoute("/_authenticated/children")({
  head: () => ({ meta: [{ title: "Children — CRS" }] }),
  component: ChildrenPage,
});

interface Row {
  id: number; full_name: string; gender: string; date_of_birth: string | null;
  parent_name: string | null; parent_phone: string | null;
  sector_name: string; cell_name: string;
}

function ChildrenPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [f, setF] = useState({ full_name: "", gender: "female", date_of_birth: "", parent_name: "", parent_phone: "", address: "" });
  const [busy, setBusy] = useState(false);

  async function load() { setRows(await api<Row[]>("/children")); }
  useEffect(() => { load().catch((e) => toast.error(e.message)); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try { await api("/children", { method: "POST", body: f });
      toast.success("Child registered");
      setF({ full_name: "", gender: "female", date_of_birth: "", parent_name: "", parent_phone: "", address: "" });
      load();
    } catch (e: any) { toast.error(e.message); } finally { setBusy(false); }
  }

  async function del(id: number) {
    if (!confirm("Delete this child record?")) return;
    try { await api(`/children/${id}`, { method: "DELETE" }); load(); }
    catch (e: any) { toast.error(e.message); }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Children</h1>
        <Card><CardContent className="p-0">
          <Table>
            <TableHeader><TableRow>
              <TableHead>Name</TableHead><TableHead>Gender</TableHead><TableHead>DOB</TableHead>
              <TableHead>Parent</TableHead><TableHead>Phone</TableHead><TableHead>Location</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow></TableHeader>
            <TableBody>
              {rows && rows.length === 0 && <TableRow><TableCell colSpan={7} className="py-8 text-center text-muted-foreground">No children registered yet.</TableCell></TableRow>}
              {rows?.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.full_name}</TableCell>
                  <TableCell className="capitalize">{r.gender}</TableCell>
                  <TableCell>{r.date_of_birth ?? "—"}</TableCell>
                  <TableCell>{r.parent_name ?? "—"}</TableCell>
                  <TableCell>{r.parent_phone ?? "—"}</TableCell>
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
        <CardHeader><CardTitle>Register child</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={add} className="space-y-3">
            <div><Label>Full name</Label><Input value={f.full_name} onChange={(e) => setF({ ...f, full_name: e.target.value })} required /></div>
            <div><Label>Gender</Label>
              <Select value={f.gender} onValueChange={(v) => setF({ ...f, gender: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="female">Female</SelectItem><SelectItem value="male">Male</SelectItem></SelectContent>
              </Select>
            </div>
            <div><Label>Date of birth</Label><Input type="date" value={f.date_of_birth} onChange={(e) => setF({ ...f, date_of_birth: e.target.value })} /></div>
            <div><Label>Parent name</Label><Input value={f.parent_name} onChange={(e) => setF({ ...f, parent_name: e.target.value })} /></div>
            <div><Label>Parent phone</Label><Input value={f.parent_phone} onChange={(e) => setF({ ...f, parent_phone: e.target.value })} /></div>
            <div><Label>Address</Label><Input value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} /></div>
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Saving…" : "Register"}</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
