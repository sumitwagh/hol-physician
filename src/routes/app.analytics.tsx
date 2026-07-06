import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageBody, KpiCard } from "@/components/page-shell";
import { ENROLLMENT_TREND, REVENUE_TREND, RISK_DISTRIBUTION, PATIENT_VITALS_30D } from "@/lib/mock-data";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

export const Route = createFileRoute("/app/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  return (
    <>
      <PageHeader title="Analytics" subtitle="Population health and operational metrics — last 6 months" />
      <PageBody className="space-y-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <KpiCard label="Avg HbA1c (cohort)" value="5.4%" delta="−0.3 pts YoY" trend="up" />
          <KpiCard label="Avg VO₂ max" value="42.1" delta="+2.8" trend="up" />
          <KpiCard label="Sleep score" value="78" delta="+5 pts" trend="up" />
          <KpiCard label="AI digest acceptance" value="94%" delta="+6 pts" trend="up" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-base font-semibold">Enrollment trajectory</h3>
            <div className="mt-4 h-[280px]">
              <ResponsiveContainer>
                <AreaChart data={ENROLLMENT_TREND}>
                  <defs><linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent-brand)" stopOpacity={0.4} /><stop offset="100%" stopColor="var(--accent-brand)" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="patients" stroke="var(--accent-brand)" fill="url(#ag1)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-base font-semibold">Risk tier composition</h3>
            <div className="mt-4 h-[280px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={RISK_DISTRIBUTION} dataKey="value" nameKey="tier" outerRadius={100} label={(e: { tier: string; value: number }) => `${e.tier} ${e.value}`}>
                    {RISK_DISTRIBUTION.map((d) => <Cell key={d.tier} fill={d.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-base font-semibold">Revenue mix</h3>
            <div className="mt-4 h-[280px]">
              <ResponsiveContainer>
                <BarChart data={REVENUE_TREND}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="mrr" stackId="a" fill="var(--primary)" radius={[0,0,0,0]} />
                  <Bar dataKey="expansion" stackId="a" fill="var(--accent-brand)" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-base font-semibold">Cohort biometric trend</h3>
            <div className="mt-4 h-[280px]">
              <ResponsiveContainer>
                <LineChart data={PATIENT_VITALS_30D}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="glucose" stroke="var(--accent-brand)" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="hrv" stroke="var(--primary)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </PageBody>
    </>
  );
}
