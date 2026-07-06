import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "physician";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  avatar: string;
  practice: string;
}

export const DEMO_USERS: Record<Role, AuthUser & { password: string }> = {
  physician: {
    id: "u_phys_044",
    name: "Dr. Marcus Whitfield",
    email: "m.whitfield@hol-health.com",
    password: "HOL-Phys-2026",
    role: "physician",
    title: "Medical Director, Concierge Practice",
    avatar: "MW",
    practice: "Pacific Coast Concierge Medicine",
  },
};

interface AuthState {
  user: AuthUser | null;
  login: (role: Role) => Promise<void>;
  logout: () => void;
}

const AuthCtx = createContext<AuthState | null>(null);
const STORAGE_KEY = "hol.session.v1";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (raw) setUser(JSON.parse(raw));
    } catch { /* noop */ }
  }, []);

  const login = async (role: Role = "physician") => {
    await new Promise((r) => setTimeout(r, 650));
    const { password: _pw, ...u } = DEMO_USERS[role];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    setUser(u);
  };

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
