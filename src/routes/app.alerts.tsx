import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageBody } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ALERTS, type AlertSeverity } from "@/lib/mock-data";
import { AlertTriangle, CheckCircle2, Bell } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/alerts")({
  component: AlertsPage,
});

const TABS: (AlertSeverity | "All")[] = ["All", "Critical", "High", "Moderate", "Info"];

function severityStyle(s: AlertSeverity) {
  switch (s) {
    case "Critical": return { border: "border-l-destructive", bg: "bg-destructive/5", label: "bg-destructive text-white" };
    case "High": return { border: "border-l-[color:var(--warning)]", bg: "bg-[color:var(--warning)]/5", label: "bg-[color:var(--warning)] text-white" };
    case "Moderate": return { border: "border-l-[color:var(--info)]", bg: "bg-[color:var(--info)]/5", label: "bg-[color:var(--info)] text-white" };
    case "Info": return { border: "border-l-[color:var(--success)]", bg: "bg-[color:var(--success)]/5", label: "bg-[color:var(--success)] text-white" };
  }
}

function AlertsPage() {
  const [tab, setTab] = useState<AlertSeverity | "All">("All");
  const [resolved, setResolved] = useState<string[]>([]);
  const list = ALERTS.filter((a) => (tab === "All" || a.severity === tab) && !resolved.includes(a.id));

  return (
    <>
      <PageHeader
        title="Alert Center"
        subtitle="Real-time signals across your panel · sorted by clinical severity"
        actions={
          <Button variant="outline" size="sm" onClick={() => toast.success("All alerts marked as read")}>
            <CheckCircle2 className="mr-1.5 h-4 w-4" />Mark all read
          </Button>
        }
      />
      <PageBody className="space-y-4">
        <Tabs value={tab} onValueChange={(v) => setTab(v as AlertSeverity | "All")}>
          <TabsList>
            {TABS.map((t) => (
              <TabsTrigger key={t} value={t} className="text-xs">
                {t}
                <span className="ml-1.5 rounded bg-muted px-1.5 text-[10px] tabular-nums">
                  {t === "All" ? ALERTS.length : ALERTS.filter((a) => a.severity === t).length}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="space-y-2.5">
          {list.map((a) => {
            const s = severityStyle(a.severity);
            return (
              <div key={a.id} className={`rounded-xl border border-border border-l-4 ${s.border} ${s.bg} p-4`}>
                <div className="flex flex-wrap items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-card"><AlertTriangle className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold">{a.title}</p>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${s.label}`}>{a.severity}</span>
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold">{a.kind}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">{a.patient}</p>
                    <p className="mt-1 text-sm">{a.detail}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{a.time}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => { setResolved((r) => [...r, a.id]); toast.success("Alert resolved"); }}>Resolve</Button>
                    <Button size="sm" className="gradient-brand text-white" onClick={() => toast.info("Escalated to physician review")}>Escalate</Button>
                  </div>
                </div>
              </div>
            );
          })}
          {list.length === 0 && (
            <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
              <Bell className="mx-auto mb-2 h-6 w-6 opacity-40" />
              All clear. No active alerts.
            </div>
          )}
        </div>
      </PageBody>
    </>
  );
}