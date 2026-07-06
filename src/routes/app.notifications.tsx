import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageBody } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { NOTIFICATION_PREFS, NOTIFICATION_DELIVERY_LOG } from "@/lib/mock-data";
import { Bell, Mail, MessageSquare, Smartphone, ShieldAlert, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/notifications")({
  component: NotificationsPage,
});

type Channel = "inApp" | "push" | "email" | "sms";

function NotificationsPage() {
  const [prefs, setPrefs] = useState(NOTIFICATION_PREFS);

  const toggle = (event: string, channel: Channel) => {
    setPrefs((p) => p.map((row) => (row.event === event ? { ...row, [channel]: !row[channel] } : row)));
    toast.success("Preference updated");
  };

  return (
    <>
      <PageHeader
        title="Notifications"
        subtitle="In-app, push, email, and SMS — never contain PHI in email or SMS"
        actions={
          <Button size="sm" className="gradient-brand text-white" onClick={() => toast.success("Test notification sent")}>
            <Bell className="mr-1.5 h-4 w-4" />Send test
          </Button>
        }
      />
      <PageBody className="space-y-6">
        <div className="rounded-xl border border-[color:var(--info)]/30 bg-[color:var(--info)]/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 text-[color:var(--info)]" />
            <div className="text-sm">
              <p className="font-semibold">PHI safety policy</p>
              <p className="mt-0.5 text-muted-foreground">
                Outbound email and SMS never include patient identifiers, diagnoses, biomarker values, or medications.
                Notifications direct users back to the platform for full details.
              </p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="prefs" className="space-y-4">
          <TabsList>
            <TabsTrigger value="prefs">Channel preferences</TabsTrigger>
            <TabsTrigger value="log">Delivery log</TabsTrigger>
          </TabsList>

          <TabsContent value="prefs">
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3 text-left">Event</th>
                    <th className="px-4 py-3 text-center"><Bell className="mx-auto h-4 w-4" /> In-app</th>
                    <th className="px-4 py-3 text-center"><Smartphone className="mx-auto h-4 w-4" /> Push</th>
                    <th className="px-4 py-3 text-center"><Mail className="mx-auto h-4 w-4" /> Email</th>
                    <th className="px-4 py-3 text-center"><MessageSquare className="mx-auto h-4 w-4" /> SMS</th>
                  </tr>
                </thead>
                <tbody>
                  {prefs.map((row) => (
                    <tr key={row.event} className="border-t border-border">
                      <td className="px-4 py-3">
                        <p className="font-medium">{row.event}</p>
                        <p className="text-xs text-muted-foreground">{row.description}</p>
                      </td>
                      {(["inApp", "push", "email", "sms"] as Channel[]).map((c) => (
                        <td key={c} className="px-4 py-3 text-center">
                          <Switch checked={row[c]} onCheckedChange={() => toggle(row.event, c)} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="log" className="space-y-3">
            {NOTIFICATION_DELIVERY_LOG.map((n) => (
              <div key={n.id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-mono">{n.ts}</span>
                  <span className="rounded bg-accent px-1.5 py-0.5 font-semibold uppercase tracking-wider text-primary">{n.channel}</span>
                  <span>· {n.event}</span>
                  <span className="ml-auto inline-flex items-center gap-1 text-[color:var(--success)]"><CheckCircle2 className="h-3.5 w-3.5" />{n.status}</span>
                </div>
                <p className="mt-2 text-sm">{n.body}</p>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  To: {n.recipient} · {n.phi ? <span className="text-[color:var(--info)]">PHI allowed (in-app only)</span> : <span className="text-[color:var(--success)]">PHI redacted</span>}
                </p>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </PageBody>
    </>
  );
}