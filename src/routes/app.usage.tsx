import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageBody, KpiCard } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { AI_USAGE_TREND, USAGE_KPIS, ADDON_UTILIZATION, COST_BREAKDOWN, AI_ACCEPTANCE } from "@/lib/mock-data";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, Legend } from "recharts";
import { Download, DollarSign, Sparkles, TrendingUp, Zap, Users } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/usage")({
  component: UsagePage,
});

const ICONS = [Users, Sparkles, DollarSign, Zap, TrendingUp, DollarSign];

function UsagePage() {
  return (
    <>
      <PageHeader
        title="Usage & Cost"
        subtitle="Validate AI operating cost, product utilization, and revenue assumptions across the beta"
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("CSV export queued")}>
              <Download className="mr-1.5 h-4 w-4" />Export
            </Button>
            <Button size="sm" className="gradient-brand text-white" onClick={() => toast.success("Cost alert configured")}>
              Set budget alert
            </Button>
          </>
        }
      />
      <PageBody className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {USAGE_KPIS.map((k, i) => {
            const Icon = ICONS[i % ICONS.length];
            return <KpiCard key={k.label} label={k.label} value={k.value} delta={k.delta} trend={k.tone === "success" ? "up" : "flat"} icon={<Icon className="h-4 w-4" />} />;
          })}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">AI generation volume & cost</p>
                <p className="text-xs text-muted-foreground">Reports generated and gateway spend, last 7 days</p>
              </div>
              <span className="rounded-full bg-[color:var(--success)]/10 px-2 py-0.5 text-[11px] font-semibold text-[color:var(--success)]">On budget</span>
            </div>
            <div className="h-72">
              <ResponsiveContainer>
                <AreaChart data={AI_USAGE_TREND} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="grep" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="reports" stroke="var(--primary)" fill="url(#grep)" strokeWidth={2} />
                  <Area type="monotone" dataKey="costUsd" stroke="var(--info)" fill="none" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-sm font-semibold">Cost by AI workload</p>
            <p className="text-xs text-muted-foreground">Month to date · gateway spend</p>
            <div className="mt-2 h-56">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={COST_BREAKDOWN} dataKey="value" nameKey="bucket" innerRadius={50} outerRadius={80} paddingAngle={3}>
                    {COST_BREAKDOWN.map((entry) => (
                      <Cell key={entry.bucket} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} formatter={(v: number) => `$${v.toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="space-y-1.5 text-xs">
              {COST_BREAKDOWN.map((c) => (
                <li key={c.bucket} className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: c.color }} />{c.bucket}</span>
                  <span className="tabular-nums font-semibold">${c.value.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-sm font-semibold">Add-on utilization</p>
            <p className="text-xs text-muted-foreground">Enrollment vs practice capacity · MTD revenue</p>
            <div className="mt-4 space-y-3">
              {ADDON_UTILIZATION.map((a) => {
                const pct = Math.round((a.enrolled / a.cap) * 100);
                return (
                  <div key={a.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{a.name}</span>
                      <span className="tabular-nums text-muted-foreground">{a.enrolled}/{a.cap} · <b className="text-foreground">${a.revenueMtd.toLocaleString()}</b></span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full gradient-brand" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-sm font-semibold">AI acceptance rate</p>
            <p className="text-xs text-muted-foreground">Approved vs edited vs rejected reports, weekly</p>
            <div className="mt-3 h-56">
              <ResponsiveContainer>
                <BarChart data={AI_ACCEPTANCE} stackOffset="expand">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="week" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickFormatter={(v) => `${Math.round(v * 100)}%`} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="accepted" stackId="a" fill="var(--success)" />
                  <Bar dataKey="edited" stackId="a" fill="var(--warning)" />
                  <Bar dataKey="rejected" stackId="a" fill="var(--destructive)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </PageBody>
    </>
  );
}