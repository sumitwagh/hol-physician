import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageBody } from "@/components/page-shell";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/app/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <>
      <PageHeader title="Settings" subtitle="Profile, security, and notification preferences" />
      <PageBody className="max-w-3xl space-y-6">
        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold">Profile</h2>
          <p className="mt-1 text-sm text-muted-foreground">Visible to your care team and patients.</p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-full gradient-brand text-xl font-bold text-white">{user.avatar}</span>
            <Button variant="outline" size="sm">Change photo</Button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue={user.name} /></div>
            <div className="space-y-1.5"><Label>Title</Label><Input defaultValue={user.title} /></div>
            <div className="space-y-1.5 sm:col-span-2"><Label>Email</Label><Input defaultValue={user.email} type="email" /></div>
            <div className="space-y-1.5 sm:col-span-2"><Label>Practice</Label><Input defaultValue={user.practice} /></div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold">Notifications</h2>
          <div className="mt-4 space-y-4">
            {[
              ["Critical lab values", "Alert me immediately when a critical value posts", true],
              ["AI digest ready", "Notify me when a new patient digest is ready for review", true],
              ["Patient messages", "Push notifications for new patient messages", true],
              ["Weekly summary", "Email digest of practice metrics every Monday", false],
            ].map(([t, d, on]) => (
              <div key={t as string} className="flex items-center justify-between gap-4 border-t border-border pt-4 first:border-0 first:pt-0">
                <div><p className="text-sm font-semibold">{t}</p><p className="text-xs text-muted-foreground">{d}</p></div>
                <Switch defaultChecked={on as boolean} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-base font-semibold">Security</h2>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between"><div><p className="text-sm font-semibold">Two-factor authentication</p><p className="text-xs text-muted-foreground">Required for all clinical accounts</p></div><span className="text-xs font-semibold text-[color:var(--success)]">Enabled</span></div>
            <div className="flex items-center justify-between"><div><p className="text-sm font-semibold">Session timeout</p><p className="text-xs text-muted-foreground">Auto sign-out after 15 minutes idle</p></div><span className="text-xs text-muted-foreground">15 min</span></div>
          </div>
        </section>

        <div className="flex justify-end gap-2">
          <Button variant="outline">Cancel</Button>
          <Button className="gradient-brand text-white">Save changes</Button>
        </div>
      </PageBody>
    </>
  );
}
