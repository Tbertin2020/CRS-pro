import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Printer, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_authenticated/reports/$id")({
  head: () => ({ meta: [{ title: "Report — CRS" }] }),
  component: ReportView,
});

interface ReportFull {
  id: number; title: string; period_start: string; period_end: string;
  summary: string; cases_count: number; author: string;
  sector_name: string; cell_name: string | null; created_at: string;
}

function ReportView() {
  const { id } = Route.useParams();
  const [r, setR] = useState<ReportFull | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    api<ReportFull>(`/reports/${id}`).then(setR).catch((e) => setErr(e.message));
  }, [id]);

  if (err) return <div className="text-destructive">{err}</div>;
  if (!r) return <div className="text-muted-foreground">Loading…</div>;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="no-print flex items-center justify-between">
        <Link to="/reports"><Button variant="ghost"><ArrowLeft className="mr-2 size-4" />Back</Button></Link>
        <Button onClick={() => window.print()}><Printer className="mr-2 size-4" />Print / Save PDF</Button>
      </div>
      <article className="rounded-lg border bg-card p-8 print:border-0 print:p-0">
        <header className="border-b pb-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">National Child Development Agency · Child Right System</p>
          <h1 className="mt-2 text-2xl font-bold">{r.title}</h1>
          <div className="mt-2 text-sm text-muted-foreground">
            Period: <strong>{r.period_start}</strong> → <strong>{r.period_end}</strong> ·
            Location: <strong>{r.sector_name}{r.cell_name ? ` / ${r.cell_name}` : ""}</strong> ·
            Author: <strong>{r.author}</strong>
          </div>
        </header>
        <section className="mt-6">
          <h2 className="text-base font-semibold">Cases recorded in period</h2>
          <p className="mt-1 text-3xl font-bold">{r.cases_count}</p>
        </section>
        <section className="mt-6">
          <h2 className="text-base font-semibold">Summary</h2>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{r.summary}</p>
        </section>
        <footer className="mt-10 grid grid-cols-2 gap-8 border-t pt-6 text-sm">
          <div><div className="mb-10">Prepared by</div><div className="border-t pt-1">{r.author}</div></div>
          <div><div className="mb-10">Approved by</div><div className="border-t pt-1">_____________________</div></div>
        </footer>
        <p className="mt-6 text-right text-xs text-muted-foreground">Generated {new Date(r.created_at).toLocaleString()}</p>
      </article>
    </div>
  );
}
