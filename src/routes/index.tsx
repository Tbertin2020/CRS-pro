import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Shield, FileText, Users, BarChart3 } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Child Right System — NCDA" },
      { name: "description", content: "Track, report, and manage child-rights abuse cases across Rwanda's IZU network." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2 font-semibold text-primary">
            <Shield className="size-5" /> CRS
          </div>
          <nav className="flex items-center gap-2">
            <Link to="/login"><Button variant="ghost">Login</Button></Link>
            <Link to="/register"><Button>Register</Button></Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-20 grid gap-12 md:grid-cols-2 items-center">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-primary">National Child Development Agency</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
            Child Right System
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A secure, centralized platform for <strong>Inshuti z'Umuryango</strong> to record cases,
            submit weekly and monthly reports, and help local authorities act on child-rights abuse.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/login"><Button size="lg">Sign in</Button></Link>
            <Link to="/register"><Button size="lg" variant="outline">Create IZU account</Button></Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl border bg-muted group">
          <img 
            src="/children_hero.png" 
            alt="Happy children playing and learning" 
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
      </section>

      <section className="border-t bg-muted/40">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FileText, t: "Submit cases", d: "Cell-level IZU record abuse cases and link children, suspects, and evidence." },
            { icon: BarChart3, t: "Weekly reports", d: "Generate and print reports scoped to your cell or sector." },
            { icon: Users, t: "Role-based access", d: "Admin, sector IZU, and cell IZU each see only the data they are responsible for." },
            { icon: Shield, t: "Audit-ready", d: "Every record is tied to its author and timestamped for accountability." },
          ].map((f) => (
            <div key={f.t} className="rounded-lg border bg-card p-5">
              <f.icon className="size-6 text-primary" />
              <h3 className="mt-3 font-semibold">{f.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Child Right System 
      </footer>
    </div>
  );
}
