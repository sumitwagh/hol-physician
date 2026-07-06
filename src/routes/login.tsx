import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/brand-logo";
import { useAuth, DEMO_USERS } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — HOL" }] }),
  beforeLoad: () => {
    if (typeof window !== "undefined" && window.localStorage.getItem("hol.session.v1")) {
      throw redirect({ to: "/app" });
    }
  },
  component: LoginPage,
});

function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(DEMO_USERS.physician.email);
  const [password, setPassword] = useState(DEMO_USERS.physician.password);
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) navigate({ to: "/app" });
  }, [user, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password.trim()) { setError("Email and password are required."); return; }
    if (!email.includes("@")) { setError("Enter a valid email address."); return; }
    const expected = DEMO_USERS.physician;
    if (email !== expected.email || password !== expected.password) {
      setError("Invalid email or password.");
      return;
    }
    setSubmitting(true);
    try {
      await login("physician");
      toast.success(`Welcome back, ${expected.name.split(" ")[0]}`, {
        description: "Signed in as Physician",
      });
      navigate({ to: "/app" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Left panel — brand */}
      <div className="relative hidden overflow-hidden gradient-hero lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.78 0.13 195 / 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.55 0.2 278 / 0.35) 0%, transparent 50%)" }} />
        <div className="relative">
          <BrandLogo size={32} light />
        </div>
        <div className="relative max-w-lg text-white">
          <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            The longitudinal record for whole-health optimization.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">
            HOL unifies labs, DEXA, wearables, and intake into a single AI-augmented patient
            record — built for concierge and direct primary care practices.
          </p>
          <ul className="mt-10 space-y-3 border-t border-white/15 pt-8 text-sm text-white/85">
            <li className="flex items-start gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent-brand)]" />Longitudinal patient record across labs, DEXA, and wearables</li>
            <li className="flex items-start gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent-brand)]" />AI-assisted optimization digests with physician review workflow</li>
            <li className="flex items-start gap-3"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent-brand)]" />Native coach tooling, secure messaging, and clinical content engine</li>
          </ul>
        </div>
        <div className="relative" />
      </div>

      {/* Right panel — form */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 flex justify-center">
            <BrandLogo size={32} />
          </div>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Sign in to HOL</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Physician workspace access. Demo credentials are pre-filled.
          </p>

          <form onSubmit={onSubmit} className="mt-7 space-y-4" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email address</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email" type="email" autoComplete="email" required
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  className="h-11 pl-9"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button type="button" className="text-xs font-medium text-primary hover:underline">Forgot password?</button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password" type={showPw ? "text" : "password"} autoComplete="current-password" required
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  className="h-11 pl-9 pr-10"
                />
                <button
                  type="button" onClick={() => setShowPw((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-muted"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-input accent-[color:var(--primary)]"
              />
              <span className="text-muted-foreground">Keep me signed in on this device</span>
            </label>

            {error && (
              <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm text-destructive">
                {error}
              </div>
            )}

            <Button type="submit" disabled={submitting} className="h-11 w-full text-sm font-semibold gradient-brand text-white hover:opacity-95">
              {submitting ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Authenticating…</>) : "Sign in"}
            </Button>

            <div className="rounded-lg border border-border bg-muted/40 px-3.5 py-3 text-xs">
              <p className="font-semibold text-foreground">Demo credentials</p>
              <p className="mt-1 text-muted-foreground">
                <span className="font-mono">{DEMO_USERS.physician.email}</span> ·{" "}
                <span className="font-mono">{DEMO_USERS.physician.password}</span>
              </p>
            </div>
          </form>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            Protected health information. Authorized clinical personnel only.
          </p>
        </div>
      </div>
    </div>
  );
}
