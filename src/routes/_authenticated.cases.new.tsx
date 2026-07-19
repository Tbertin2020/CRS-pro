import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/cases/new")({
  head: () => ({ meta: [{ title: "New case — CRS" }] }),
  component: NewCase,
});

const CATEGORIES = [
  "physical_abuse", "sexual_abuse", "neglect", "child_labor",
  "early_marriage", "denial_of_education", "other",
];

function NewCase() {
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const [children, setChildren] = useState<{ id: number; full_name: string }[]>([]);
  const [suspects, setSuspects] = useState<{ id: number; full_name: string }[]>([]);
  const [f, setF] = useState({
    title: "", category: "physical_abuse", description: "",
    occurred_on: new Date().toISOString().slice(0, 10),
    child_id: "", suspect_id: "",
  });

  useEffect(() => {
    api<any[]>("/children").then(setChildren).catch(() => {});
    api<any[]>("/suspects").then(setSuspects).catch(() => {});
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/cases", { method: "POST", body: {
        ...f,
        child_id: f.child_id ? Number(f.child_id) : null,
        suspect_id: f.suspect_id ? Number(f.suspect_id) : null,
      }});
      toast.success("Case created");
      nav({ to: "/cases" });
    } catch (e: any) { toast.error(e.message); } finally { setBusy(false); }
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader><CardTitle>New case</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div><Label>Title</Label><Input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} required /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>Category</Label>
              <Select value={f.category} onValueChange={(v) => setF({ ...f, category: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c} className="capitalize">{c.replaceAll("_"," ")}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Occurred on</Label><Input type="date" value={f.occurred_on} onChange={(e) => setF({ ...f, occurred_on: e.target.value })} required /></div>
            <div>
              <Label>Child (optional)</Label>
              <Select value={f.child_id} onValueChange={(v) => setF({ ...f, child_id: v })}>
                <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                <SelectContent>{children.map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.full_name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>Suspect (optional)</Label>
              <Select value={f.suspect_id} onValueChange={(v) => setF({ ...f, suspect_id: v })}>
                <SelectTrigger><SelectValue placeholder="—" /></SelectTrigger>
                <SelectContent>{suspects.map((s) => <SelectItem key={s.id} value={String(s.id)}>{s.full_name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <div><Label>Description</Label><Textarea rows={6} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} required /></div>
          <div className="flex gap-2">
            <Button type="submit" disabled={busy}>{busy ? "Saving…" : "Save case"}</Button>
            <Button type="button" variant="ghost" onClick={() => nav({ to: "/cases" })}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
