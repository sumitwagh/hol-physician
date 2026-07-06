import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageBody } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";
import { AUDIT_LOG } from "@/lib/mock-data";
import { Shield } from "lucide-react";

export const Route = createFileRoute("/app/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <>
      <PageHeader title="My profile" subtitle="Manage your physician credentials and preferences" />
      <PageBody>
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <div className="rounded-xl border border-border bg-card p-6 text-center">
            <span className="mx-auto grid h-24 w-24 place-items-center rounded-full gradient-brand text-3xl font-bold text-white">{user.avatar}</span>
            <h2 className="mt-4 text-lg font-bold">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{user.practice}</p>
            <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
              <p>NPI · 1932-448-201</p>
              <p>DEA · BW9284211</p>
              <p>State · CA · Active</p>
            </div>
          </div>

          <div className="space-y-6">
            <form className="rounded-xl border border-border bg-card p-6" onSubmit={(e) => { e.preventDefault(); toast.success("Profile updated"); }}>
              <h3 className="text-sm font-semibold">Contact information</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue={user.name} /></div>
                <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={user.email} /></div>
                <div className="space-y-1.5"><Label>Phone</Label><Input defaultValue="+1 (415) 555-0119" /></div>
                <div className="space-y-1.5"><Label>Practice</Label><Input defaultValue={user.practice} /></div>
              </div>
              <div className="mt-4 flex justify-end"><Button size="sm" className="gradient-brand text-white">Save changes</Button></div>
            </form>

            <div className="rounded-xl border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border p-5">
                <div>
                  <h3 className="text-base font-semibold">Your recent actions</h3>
                  <p className="text-xs text-muted-foreground">Every physician action is logged for audit</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--success)]/10 px-2 py-0.5 text-[11px] font-semibold text-[color:var(--success)]"><Shield className="h-3 w-3" />HIPAA</span>
              </div>
              <ul className="divide-y divide-border">
                {AUDIT_LOG.map((a) => (
                  <li key={a.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5">
                    <span className="text-[11px] text-muted-foreground tabular-nums">{a.ts.slice(11)}</span>
                    <div className="min-w-0">
                      <p className="truncate text-sm"><b>{a.action}</b> · {a.patient}</p>
                      <p className="truncate text-[11px] text-muted-foreground">{a.changes} — {a.reason}</p>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">AI {a.aiVersion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PageBody>
    </>
  );
}