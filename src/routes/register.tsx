import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — CRS" }] }),
  component: RegisterPage,
});

interface Loc {
  sectors: { id: number; district_id: number; name: string }[];
  cells: { id: number; sector_id: number; name: string }[];
}

function RegisterPage() {
  const nav = useNavigate();
  const [locs, setLocs] = useState<Loc | null>(null);
  const [form, setForm] = useState({
    full_name: "", username: "", email: "", phone: "", password: "",
    role: "izu" as "izu" | "sizu", sector_id: "", cell_id: "",
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => { api<Loc>("/locations", { auth: false }).then(setLocs).catch(() => {}); }, []);

  const cells = useMemo(
    () => (locs && form.sector_id ? locs.cells.filter((c) => c.sector_id === Number(form.sector_id)) : []),
    [locs, form.sector_id]
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/auth/register", {
        method: "POST", auth: false,
        body: {
          ...form,
          sector_id: form.sector_id ? Number(form.sector_id) : null,
          cell_id: form.role === "izu" && form.cell_id ? Number(form.cell_id) : null,
        },
      });
      toast.success("Account created — wait for approval before signing in.");
      nav({ to: "/login" });
    } catch (err: any) { toast.error(err.message ?? "Registration failed"); }
    finally { setBusy(false); }
  }

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden lg:flex lg:w-1/2 relative bg-muted items-center justify-center p-12 overflow-hidden border-r">
        <div className="absolute inset-0 bg-black/45 z-10" />
        <img 
          src="/children_register.png" 
          alt="Children Rights" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-md text-white text-center">
          <h2 className="text-3xl font-bold tracking-tight">Join the IZU Network</h2>
          <p className="mt-3 text-lg text-slate-200">Help monitor, report, and safeguard child safety and welfare in your community.</p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-muted/20">
        <form onSubmit={onSubmit} className="w-full max-w-lg rounded-lg border bg-card p-6 shadow-md">
          <h1 className="text-2xl font-bold tracking-tight">Create IZU account</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your account will be reviewed before activation.</p>
 
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Full name"><Input value={form.full_name} onChange={(e) => set("full_name")(e.target.value)} required /></Field>
            <Field label="Username"><Input value={form.username} onChange={(e) => set("username")(e.target.value)} required /></Field>
            <Field label="Email"><Input type="email" value={form.email} onChange={(e) => set("email")(e.target.value)} required /></Field>
            <Field label="Phone"><Input value={form.phone} onChange={(e) => set("phone")(e.target.value)} /></Field>
            <Field label="Password"><Input type="password" value={form.password} onChange={(e) => set("password")(e.target.value)} required minLength={6} /></Field>
            <Field label="Role">
              <Select value={form.role} onValueChange={(v) => setForm((f) => ({ ...f, role: v as any, cell_id: v === "sizu" ? "" : f.cell_id }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="izu">IZU (Cell)</SelectItem>
                  <SelectItem value="sizu">SIZU (Sector)</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Sector">
              <Select value={form.sector_id} onValueChange={(v) => setForm((f) => ({ ...f, sector_id: v, cell_id: "" }))}>
                <SelectTrigger><SelectValue placeholder="Choose sector" /></SelectTrigger>
                <SelectContent>{locs?.sectors.map((s) => <SelectItem key={s.id} value={String(s.id)}>{s.name}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            {form.role === "izu" && (
              <Field label="Cell">
                <Select value={form.cell_id} onValueChange={set("cell_id")}>
                  <SelectTrigger><SelectValue placeholder="Choose cell" /></SelectTrigger>
                  <SelectContent>{cells.map((c) => <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
            )}
          </div>
 
          <Button type="submit" className="mt-6 w-full" disabled={busy}>{busy ? "Submitting…" : "Create account"}</Button>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
