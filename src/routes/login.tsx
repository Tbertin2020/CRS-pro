import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — CRS" }] }),
  component: LoginPage,
});

function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await login(username, password);
      toast.success("Welcome back");
      nav({ to: "/dashboard" });
    } catch (err: any) {
      toast.error(err.message ?? "Login failed");
    } finally { setBusy(false); }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <div className="hidden lg:flex lg:w-1/2 relative bg-muted items-center justify-center p-12 overflow-hidden border-r">
        <div className="absolute inset-0 bg-black/45 z-10" />
        <img 
          src="/children_login.png" 
          alt="Child Right System" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-md text-white text-center">
          <h2 className="text-3xl font-bold tracking-tight">Child Right System</h2>
          <p className="mt-3 text-lg text-slate-200">Upholding and protecting children's rights across Rwanda's IZU network.</p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-muted/20">
        <form onSubmit={onSubmit} className="w-full max-w-sm rounded-lg border bg-card p-6 shadow-md">
          <h1 className="text-2xl font-bold tracking-tight">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">Child Right System</p>
          <div className="mt-6 space-y-4">
            <div>
              <Label htmlFor="u">Username or email</Label>
              <Input id="u" value={username} onChange={(e) => setU(e.target.value)} required autoFocus />
            </div>
            <div>
              <Label htmlFor="p">Password</Label>
              <Input id="p" type="password" value={password} onChange={(e) => setP(e.target.value)} required />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            New here? <Link to="/register" className="text-primary hover:underline font-medium">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
