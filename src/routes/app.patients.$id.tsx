import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader, PageBody, KpiCard, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { ChevronLeft, MessageSquare, Phone, Video, FileText, Sparkles } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PATIENTS, PATIENT_VITALS_30D } from "@/lib/mock-data";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/app/patients/$id")({
  component: PatientDetail,
  notFoundComponent: () => <div className="p-10 text-center text-muted-foreground">Patient not found</div>,
});

function PatientDetail() {
  const { id } = Route.useParams();
  const p = PATIENTS.find((x) => x.id === id);
  if (!p) throw notFound();

  return (
    <>
      <PageHeader
        title={p.name}
        subtitle={`${p.mrn} · ${p.age}${p.sex} · Enrolled ${p.enrolledAt} · ${p.program}`}
        actions={
          <>
            <Link to="/app/patients" className="hidden sm:inline-flex"><Button variant="ghost" size="sm"><ChevronLeft className="mr-1 h-4 w-4" />Back</Button></Link>
            <Button variant="outline" size="sm"><MessageSquare className="mr-1.5 h-4 w-4" />Message</Button>
            <Button size="sm" className="gradient-brand text-white"><Sparkles className="mr-1.5 h-4 w-4" />Run AI digest</Button>
          </>
        }
      />
      <PageBody className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          {/* Profile sidebar */}
          <aside className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-5 text-center">
              <span className="mx-auto grid h-20 w-20 place-items-center rounded-full gradient-brand text-2xl font-bold text-white">{p.initials}</span>
              <h2 className="mt-3 text-lg font-bold">{p.name}</h2>
              <p className="text-xs text-muted-foreground">{p.mrn}</p>
              <div className="mt-3 flex justify-center"><StatusPill status={`${p.riskTier} risk`} /></div>
              <div className="mt-4 grid grid-cols-3 gap-1">
                <Button variant="outline" size="sm" className="h-9"><Phone className="h-4 w-4" /></Button>
                <Button variant="outline" size="sm" className="h-9"><Video className="h-4 w-4" /></Button>
                <Button variant="outline" size="sm" className="h-9"><MessageSquare className="h-4 w-4" /></Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Care team</h3>
              <ul className="mt-3 space-y-3 text-sm">
                <li><p className="font-semibold">{p.physician}</p><p className="text-xs text-muted-foreground">Primary physician</p></li>
                <li><p className="font-semibold">Renee Vasquez, RD</p><p className="text-xs text-muted-foreground">Health coach</p></li>
                <li><p className="font-semibold">Dr. Priya Ramaswamy</p><p className="text-xs text-muted-foreground">Endocrinology consult</p></li>
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Practice</h3>
              <p className="mt-2 text-sm font-medium">{p.practice}</p>
              <p className="mt-3 text-xs text-muted-foreground">Last visit · {p.lastVisit}</p>
              <p className="text-xs text-muted-foreground">Next visit · {p.nextVisit}</p>
            </div>
          </aside>

          {/* Main */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <KpiCard label="HbA1c" value={`${p.hba1c}%`} delta="−0.3 vs 90d" trend="up" />
              <KpiCard label="LDL" value={p.ldl} delta="−12 mg/dL" trend="up" />
              <KpiCard label="VO₂ max" value={p.vo2max} delta="+1.4" trend="up" />
              <KpiCard label="Sleep score" value={p.sleepScore} delta={p.sleepScore > 70 ? "+4" : "−6"} trend={p.sleepScore > 70 ? "up" : "down"} />
            </div>

            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-2 gap-1 sm:grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="labs">Labs</TabsTrigger>
                <TabsTrigger value="wearables">Wearables</TabsTrigger>
                <TabsTrigger value="ai">AI Reports</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-4 space-y-4">
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-base font-semibold">30-day biometrics</h3>
                  <div className="mt-4 h-[260px]">
                    <ResponsiveContainer>
                      <AreaChart data={PATIENT_VITALS_30D} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                        <defs>
                          <linearGradient id="pd1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent-brand)" stopOpacity={0.5} /><stop offset="100%" stopColor="var(--accent-brand)" stopOpacity={0} /></linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                        <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                        <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                        <Area type="monotone" dataKey="glucose" stroke="var(--accent-brand)" fill="url(#pd1)" strokeWidth={2} name="Glucose (mg/dL)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {p.flags.length > 0 && (
                  <div className="rounded-xl border border-[color:var(--warning)]/30 bg-[color:var(--warning)]/5 p-5">
                    <h3 className="text-sm font-semibold">Active flags</h3>
                    <ul className="mt-2 space-y-1 text-sm">
                      {p.flags.map((f) => <li key={f}>• {f}</li>)}
                    </ul>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="labs" className="mt-4">
                <div className="overflow-hidden rounded-xl border border-border bg-card">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                      <tr><th className="px-5 py-3 text-left">Panel</th><th className="px-5 py-3 text-left">Date</th><th className="px-5 py-3 text-left">Result</th><th className="px-5 py-3 text-left">Range</th></tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {[
                        ["HbA1c","2026-06-22",`${p.hba1c}%`,"<5.7%"],
                        ["LDL cholesterol","2026-06-22",`${p.ldl} mg/dL`,"<100 mg/dL"],
                        ["HDL cholesterol","2026-06-22",`${p.hdl} mg/dL`,">40 mg/dL"],
                        ["Resting HR","2026-06-25",`${p.restingHr} bpm`,"50–80 bpm"],
                        ["Body fat %","2026-06-10",`${p.bodyFatPct}%`,"10–22%"],
                      ].map(([panel,date,result,range]) => (
                        <tr key={panel} className="hover:bg-muted/40">
                          <td className="px-5 py-3 font-medium">{panel}</td>
                          <td className="px-5 py-3 text-muted-foreground tabular-nums">{date}</td>
                          <td className="px-5 py-3 font-semibold tabular-nums">{result}</td>
                          <td className="px-5 py-3 text-muted-foreground">{range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="wearables" className="mt-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { device: "Oura Ring Gen3", status: "Connected", sync: "12 min ago" },
                    { device: "Garmin Forerunner 965", status: "Connected", sync: "32 min ago" },
                    { device: "Dexcom G7 CGM", status: "Streaming", sync: "Live" },
                    { device: "Withings Body Scan", status: "Connected", sync: "2 days ago" },
                  ].map((d) => (
                    <div key={d.device} className="rounded-xl border border-border bg-card p-5">
                      <p className="font-semibold">{d.device}</p>
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <StatusPill status={d.status} />
                        <span className="text-muted-foreground">Last sync · {d.sync}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="ai" className="mt-4 space-y-3">
                {[
                  { date: "2026-06-24", title: "Quarterly optimization digest", status: "Signed" },
                  { date: "2026-05-22", title: "Lipid trajectory analysis", status: "Signed" },
                  { date: "2026-04-18", title: "Sleep + recovery pattern review", status: "Signed" },
                ].map((r) => (
                  <div key={r.date} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-primary"><FileText className="h-4 w-4" /></span>
                      <div><p className="font-semibold">{r.title}</p><p className="text-xs text-muted-foreground">Generated {r.date}</p></div>
                    </div>
                    <StatusPill status={r.status} />
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="notes" className="mt-4">
                <div className="space-y-3">
                  {[
                    { author: p.physician, date: "2026-06-22", body: "Patient reports improved morning energy. Continuing current zone-2 protocol; adding 1 weekly VO₂ interval session. Reviewed CGM patterns — postprandial spikes reduced." },
                    { author: "Renee Vasquez, RD", date: "2026-06-15", body: "Macronutrient adherence at 88% this week. Protein target met daily. Discussed magnesium glycinate timing relative to sleep window." },
                  ].map((n, i) => (
                    <div key={i} className="rounded-xl border border-border bg-card p-5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold">{n.author}</span>
                        <span className="text-muted-foreground tabular-nums">{n.date}</span>
                      </div>
                      <p className="mt-2 text-sm">{n.body}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </PageBody>
    </>
  );
}
