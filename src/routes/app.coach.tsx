import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageBody, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { COACHES, COACH_TASKS, PATIENTS } from "@/lib/mock-data";
import { MessageSquare, ChevronRight, HeartHandshake } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/coach")({
  component: CoachPage,
});

function CoachPage() {
  return (
    <>
      <PageHeader
        title="Coach Collaboration"
        subtitle="Shared workspace with your health coaching team"
        actions={
          <Button size="sm" className="gradient-brand text-white" onClick={() => toast.success("Secure thread opened")}>
            <MessageSquare className="mr-1.5 h-4 w-4" />New thread
          </Button>
        }
      />
      <PageBody className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COACHES.map((c) => (
            <div key={c.id} className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full gradient-brand text-sm font-bold text-white">{c.avatar}</span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.specialty}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{c.patients} shared patients</span>
                <StatusPill status={c.status} />
              </div>
              <Button variant="outline" size="sm" className="mt-3 w-full" onClick={() => toast.info("Message opened")}>
                <MessageSquare className="mr-1.5 h-3.5 w-3.5" />Message
              </Button>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card lg:col-span-2">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <h3 className="text-base font-semibold">Upcoming coach tasks</h3>
                <p className="text-xs text-muted-foreground">Tasks awaiting your review or handoff</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => toast.success("Task created")}>Create task</Button>
            </div>
            <ul className="divide-y divide-border">
              {COACH_TASKS.map((t) => (
                <li key={t.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 hover:bg-muted/40">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-primary"><HeartHandshake className="h-4 w-4" /></span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{t.task}</p>
                    <p className="truncate text-xs text-muted-foreground">{t.patient} · {t.coach}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">{t.due}</span>
                    <StatusPill status={t.status} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border p-5">
              <h3 className="text-base font-semibold">Recent escalations</h3>
              <p className="text-xs text-muted-foreground">Sent from coaches for physician review</p>
            </div>
            <ul className="divide-y divide-border">
              {PATIENTS.filter((p) => p.riskTier === "High").slice(0, 5).map((p) => (
                <li key={p.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/40">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-primary">{p.initials}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{p.name}</p>
                    <p className="truncate text-[11px] text-muted-foreground">{p.flags[0] ?? "Coach flagged for review"}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageBody>
    </>
  );
}