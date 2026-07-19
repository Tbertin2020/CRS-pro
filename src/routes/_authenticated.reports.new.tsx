import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/reports/new")({
  head: () => ({ meta: [{ title: "New report — CRS" }] }),
  component: NewReport,
});

function NewReport() {
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
  const [f, setF] = useState({ title: "", period_start: weekAgo, period_end: today, summary: "" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await api<{ id: number; cases_count: number }>("/reports", { method: "POST", body: f });
      toast.success(`Report saved (${r.cases_count} cases in period)`);
      nav({ to: "/reports/$id", params: { id: String(r.id) } });
    } catch (e: any) { toast.error(e.message); } finally { setBusy(false); }
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader><CardTitle>New report</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div><Label>Title</Label><Input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="e.g. Weekly report — Bibare cell" required /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label>From</Label><Input type="date" value={f.period_start} onChange={(e) => setF({ ...f, period_start: e.target.value })} required /></div>
            <div><Label>To</Label><Input type="date" value={f.period_end} onChange={(e) => setF({ ...f, period_end: e.target.value })} required /></div>
          </div>
          <div><Label>Summary</Label><Textarea rows={8} value={f.summary} onChange={(e) => setF({ ...f, summary: e.target.value })} required /></div>
          <div className="flex gap-2">
            <Button type="submit" disabled={busy}>{busy ? "Saving…" : "Create report"}</Button>
            <Button type="button" variant="ghost" onClick={() => nav({ to: "/reports" })}>Cancel</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
