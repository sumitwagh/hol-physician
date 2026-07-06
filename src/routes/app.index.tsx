import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { PageHeader, PageBody, KpiCard, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import {
  Users, Activity, AlertTriangle, Calendar, ClipboardCheck, Sparkles,
  ArrowUpRight, ChevronRight, MessageSquare, Search, FileText, Clock, ShieldCheck, TrendingUp,
} from "lucide-react";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import {
  APPOINTMENTS, PATIENTS, MESSAGES, REVIEW_QUEUE,
  RISK_DISTRIBUTION, PATIENT_VITALS_30D, NOTIFICATIONS,
} from "@/lib/mock-data";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/app/")({
  component: Dashboard,
});

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const myPatients = PATIENTS.filter((p) => p.physician === user?.name);
  const todayAppts = APPOINTMENTS.filter((a) => a.time.startsWith("2026-06-26"));
  const pendingReviews = REVIEW_QUEUE.filter((r) => r.status === "Pending" || r.status === "Urgent");
  const urgent = REVIEW_QUEUE.filter((r) => r.priority === "Urgent" || r.status === "Urgent");
  const unreadMsgs = MESSAGES.filter((m) => m.unread).length;
  const avgConfidence = Math.round(
    (REVIEW_QUEUE.reduce((a, r) => a + r.aiConfidence, 0) / REVIEW_QUEUE.length) * 100,
  );

  return (
    <>
      <PageHeader
        title={`Good morning, ${user!.name.split(" ").slice(-1)[0]}`}
        subtitle={`${user!.practice} · Monday, July 6, 2026`}
        actions={
          <>
            <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={() => navigate({ to: "/app/appointments" })}>
              <Calendar className="mr-1.5 h-4 w-4" />Today
            </Button>
            <Button size="sm" className="gradient-brand text-white" onClick={() => navigate({ to: "/app/ai-review" })}>
              <ClipboardCheck className="mr-1.5 h-4 w-4" />Review queue
            </Button>
          </>
        }
      />
      <PageBody className="space-y-6">
        {/* KPI row 1 */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <KpiCard label="Today's patients" value={todayAppts.length} delta="2 telehealth" hint="3 in-person" icon={<Calendar className="h-4 w-4" />} />
          <KpiCard label="Reports pending" value={pendingReviews.length} delta={`${urgent.length} urgent`} trend="down" icon={<ClipboardCheck className="h-4 w-4" />} />
          <KpiCard label="Urgent cases" value={urgent.length} delta="Requires review" trend="down" icon={<AlertTriangle className="h-4 w-4" />} />
          <KpiCard label="Avg review time" value="1.8m" delta="-0.4m vs last wk" trend="up" icon={<Clock className="h-4 w-4" />} />
        </div>
        {/* KPI row 2 */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <KpiCard label="Unread messages" value={unreadMsgs} delta="1 critical" trend="down" icon={<MessageSquare className="h-4 w-4" />} />
          <KpiCard label="Panel size" value={myPatients.length || 84} delta="+4 this month" icon={<Users className="h-4 w-4" />} />
          <KpiCard label="Engagement score" value="87" delta="+3 vs last month" trend="up" icon={<TrendingUp className="h-4 w-4" />} />
          <KpiCard label="AI confidence" value={`${avgConfidence}%`} delta="Above threshold" trend="up" icon={<ShieldCheck className="h-4 w-4" />} />
        </div>

        {/* Quick actions */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <QuickAction icon={<Sparkles className="h-4 w-4" />} label="Generate report" onClick={() => toast.success("AI digest queued", { description: "Estimated completion · 45 seconds" })} />
          <QuickAction icon={<Sparkles className="h-4 w-4" />} label="Open AI Copilot" onClick={() => navigate({ to: "/app/copilot" })} />
          <QuickAction icon={<ClipboardCheck className="h-4 w-4" />} label="Review pending reports" onClick={() => navigate({ to: "/app/ai-review" })} />
          <QuickAction icon={<Search className="h-4 w-4" />} label="Search patient" onClick={() => navigate({ to: "/app/patients" })} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold">Cohort vitals — 30 day trailing</h3>
                <p className="text-xs text-muted-foreground">Glucose mg/dL · HRV ms (cohort median)</p>
              </div>
              <div className="hidden gap-1 sm:flex">
                <Button variant="secondary" size="sm" className="h-7 text-xs">30d</Button>
                <Button variant="ghost" size="sm" className="h-7 text-xs">90d</Button>
                <Button variant="ghost" size="sm" className="h-7 text-xs">1y</Button>
              </div>
            </div>
            <div className="mt-4 h-[280px] w-full">
              <ResponsiveContainer>
                <AreaChart data={PATIENT_VITALS_30D} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent-brand)" stopOpacity={0.4} /><stop offset="100%" stopColor="var(--accent-brand)" stopOpacity={0} /></linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.3} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="glucose" stroke="var(--accent-brand)" fill="url(#g1)" strokeWidth={2} />
                  <Area type="monotone" dataKey="hrv" stroke="var(--primary)" fill="url(#g2)" strokeWidth={2} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-base font-semibold">Risk distribution</h3>
            <p className="text-xs text-muted-foreground">Across active panel</p>
            <div className="mt-2 h-[200px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={RISK_DISTRIBUTION} dataKey="value" nameKey="tier" innerRadius={50} outerRadius={80} paddingAngle={3}>
                    {RISK_DISTRIBUTION.map((d) => <Cell key={d.tier} fill={d.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-2 space-y-1.5">
              {RISK_DISTRIBUTION.map((d) => (
                <li key={d.tier} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} />{d.tier}</span>
                  <span className="font-semibold tabular-nums">{d.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-border bg-card lg:col-span-2">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h3 className="text-base font-semibold">Today's appointments</h3>
              <Link to="/app/appointments" className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1">View all <ArrowUpRight className="h-3 w-3" /></Link>
            </div>
            <ul className="divide-y divide-border">
              {todayAppts.map((a) => (
                <li key={a.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 py-3.5 hover:bg-muted/40">
                  <div className="w-16 shrink-0">
                    <p className="text-sm font-semibold tabular-nums">{a.time.slice(11, 16)}</p>
                    <p className="text-[11px] text-muted-foreground">{a.duration} min</p>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{a.patient}</p>
                    <p className="truncate text-xs text-muted-foreground">{a.type} · {a.mode}</p>
                  </div>
                  <StatusPill status={a.status} />
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h3 className="text-base font-semibold">Recent notifications</h3>
              <Link to="/app/alerts" className="text-xs font-medium text-primary hover:underline">All alerts</Link>
            </div>
            <ul className="divide-y divide-border">
              {NOTIFICATIONS.map((n) => (
                <li key={n.id} className="flex gap-3 px-5 py-3.5 hover:bg-muted/40">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    n.type === "critical" ? "bg-[color:var(--destructive)]" :
                    n.type === "warning" ? "bg-[color:var(--warning)]" :
                    n.type === "success" ? "bg-[color:var(--success)]" : "bg-[color:var(--info)]"
                  }`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{n.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{n.body}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recent activity + Reports pending */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h3 className="text-base font-semibold">Reports pending your review</h3>
              <Link to="/app/ai-review" className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1">Open queue <ChevronRight className="h-3 w-3" /></Link>
            </div>
            <ul className="divide-y divide-border">
              {pendingReviews.slice(0, 4).map((r) => (
                <li key={r.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-muted/40">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-primary"><FileText className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{r.patient}</p>
                    <p className="truncate text-xs text-muted-foreground">{r.reportType} · Confidence {(r.aiConfidence * 100).toFixed(0)}%</p>
                  </div>
                  <StatusPill status={r.priority} />
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h3 className="text-base font-semibold">Recent activity</h3>
              <span className="text-xs text-muted-foreground">Last 60 min</span>
            </div>
            <ul className="divide-y divide-border">
              {[
                { id: 1, actor: "AI Engine", action: "generated report", target: "Ethan Patterson", time: "08:42", icon: Sparkles },
                { id: 2, actor: "You", action: "approved report", target: "Marcus Donnelly", time: "08:15", icon: ClipboardCheck },
                { id: 3, actor: "Quest Diagnostics", action: "delivered results", target: "Lab order #8821", time: "07:58", icon: FileText },
                { id: 4, actor: "Coach Renee", action: "logged coaching note", target: "Olivia Aronson", time: "07:22", icon: Activity },
              ].map((a) => (
                <li key={a.id} className="flex items-center gap-3 px-5 py-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-primary"><a.icon className="h-3.5 w-3.5" /></span>
                  <div className="min-w-0 flex-1 text-sm">
                    <span className="font-semibold">{a.actor}</span>{" "}
                    <span className="text-muted-foreground">{a.action}</span>{" "}
                    <span className="font-medium">{a.target}</span>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground tabular-nums">{a.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageBody>
    </>
  );
}

function QuickAction({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-primary/40 hover:shadow-[var(--shadow-md)]"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg gradient-brand text-white">{icon}</span>
      <span className="flex-1 text-sm font-semibold">{label}</span>
      <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}