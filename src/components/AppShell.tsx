import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useAuth, type Role } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, FileText, FolderOpen, Baby, UserX, Users2, LogOut, Shield } from "lucide-react";
import type { ComponentType, ReactNode } from "react";

interface NavItem { to: string; label: string; icon: ComponentType<any>; roles?: Role[] }

const NAV: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/cases",     label: "Cases",     icon: FolderOpen },
  { to: "/reports",   label: "Reports",   icon: FileText },
  { to: "/children",  label: "Children",  icon: Baby },
  { to: "/suspects",  label: "Suspects",  icon: UserX },
  { to: "/izus",      label: "IZU Accounts", icon: Users2, roles: ["admin", "sizu"] },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (!user) return null;

  const items = NAV.filter((n) => !n.roles || n.roles.includes(user.role));

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="no-print sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
        <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-5 font-semibold">
          <Shield className="size-5 text-sidebar-primary" /> CRS
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {items.map((n) => {
            const active = pathname === n.to || pathname.startsWith(n.to + "/");
            return (
              <Link key={n.to} to={n.to}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                  active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}>
                <n.icon className="size-4" /> {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-sidebar-border p-3 text-sm">
          <div className="px-2 py-1 font-medium">{user.full_name}</div>
          <div className="px-2 pb-2 text-xs uppercase tracking-wide opacity-70">{user.role}</div>
          <Button variant="ghost" size="sm" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => { logout(); nav({ to: "/login" }); }}>
            <LogOut className="mr-2 size-4" /> Sign out
          </Button>
        </div>
      </aside>

      <main className="flex-1">
        <header className="no-print sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur md:px-8">
          <div className="text-sm text-muted-foreground">Child Right System</div>
          <div className="text-sm">{user.full_name} · <span className="font-medium uppercase text-primary">{user.role}</span></div>
        </header>
        <div className="p-4 md:p-8">{children}</div>
      </main>
    </div>
  );
}
