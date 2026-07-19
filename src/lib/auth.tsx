import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, tokenStore } from "./api";

export type Role = "admin" | "sizu" | "izu";
export interface AuthUser {
  id: number;
  full_name: string;
  username: string;
  email: string;
  phone: string | null;
  role: Role;
  status: string;
  sector_id: number | null;
  cell_id: number | null;
}

interface AuthCtx {
  user: AuthUser | null;
  ready: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = tokenStore.get();
    if (!t) { setReady(true); return; }
    api<{ user: AuthUser }>("/auth/me")
      .then((r) => setUser(r.user))
      .catch(() => tokenStore.clear())
      .finally(() => setReady(true));
  }, []);

  const value: AuthCtx = {
    user,
    ready,
    async login(username, password) {
      const r = await api<{ token: string; user: AuthUser }>("/auth/login", {
        method: "POST",
        body: { username, password },
        auth: false,
      });
      tokenStore.set(r.token);
      setUser(r.user);
    },
    logout() {
      tokenStore.clear();
      setUser(null);
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used within AuthProvider");
  return v;
}
