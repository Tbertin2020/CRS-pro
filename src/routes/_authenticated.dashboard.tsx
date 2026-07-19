import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FolderOpen, FileText, Baby, UserX, AlertCircle, CheckCircle2, UsersRound } from "lucide-react";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — CRS" }] }),
  component: Dashboard,
});

interface Stats {
  totals: { totalCases: number; openCases: number; closedCases: number; children: number; suspects: number; reports: number; pendingUsers: number };
  byCategory: { category: string; n: number }[];
  byMonth: { month: string; n: number }[];
}

function Dashboard() {
  const { user } = useAuth();
  const [s, setS] = useState<Stats | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    api<Stats>("/stats").then(setS).catch((e) => setErr(e.message));
  }, []);

  if (err) return <div className="rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">{err}</div>;
  if (!s) return <div className="text-muted-foreground">Loading…</div>;

  const t = s.totals;
  const cards = [
    { t: "Total cases", v: t.totalCases, icon: FolderOpen },
    { t: "Open", v: t.openCases, icon: AlertCircle },
    { t: "Closed", v: t.closedCases, icon: CheckCircle2 },
    { t: "Reports", v: t.reports, icon: FileText },
    { t: "Children", v: t.children, icon: Baby },
    { t: "Suspects", v: t.suspects, icon: UserX },
  ];
  if (user?.role !== "izu") cards.push({ t: "Pending accounts", v: t.pendingUsers, icon: UsersRound });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Overview scoped to your {user?.role === "izu" ? "cell" : user?.role === "sizu" ? "sector" : "entire system"}.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {cards.map((c) => (
          <Card key={c.t}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{c.t}</CardTitle>
              <c.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent><div className="text-3xl font-semibold">{c.v}</div></CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Cases by category</CardTitle></CardHeader>
          <CardContent>
            {s.byCategory.length === 0 ? <p className="text-sm text-muted-foreground">No data yet.</p> : (
              <ul className="space-y-2">
                {s.byCategory.map((r) => {
                  const max = Math.max(...s.byCategory.map((x) => x.n), 1);
                  return (
                    <li key={r.category}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="capitalize">{r.category.replaceAll("_", " ")}</span>
                        <span className="font-medium">{r.n}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded bg-muted">
                        <div className="h-full bg-primary" style={{ width: `${(r.n / max) * 100}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Cases by month</CardTitle></CardHeader>
          <CardContent>
            {s.byMonth.length === 0 ? <p className="text-sm text-muted-foreground">No data yet.</p> : (
              <div className="flex h-40 items-end gap-2">
                {s.byMonth.map((r) => {
                  const max = Math.max(...s.byMonth.map((x) => x.n), 1);
                  return (
                    <div key={r.month} className="flex flex-1 flex-col items-center gap-1">
                      <div className="w-full rounded-t bg-primary" style={{ height: `${(r.n / max) * 100}%` }} title={`${r.n} cases`} />
                      <div className="text-[10px] text-muted-foreground">{r.month.slice(5)}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
