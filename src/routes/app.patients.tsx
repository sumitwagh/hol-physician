import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useMemo, type ReactNode } from "react";
import { PageHeader, PageBody, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Download, Plus, Heart, Droplet, Thermometer, Scale, Wind, Activity } from "lucide-react";
import { PATIENTS } from "@/lib/mock-data";
import { FormDialog } from "@/components/form-dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/app/patients")({
  component: PatientsPage,
});

const TIERS = ["All", "Low", "Moderate", "Elevated", "High"] as const;

function VitalStat({ icon, value, color, critical }: { icon: ReactNode; value: string | number; color: string; critical?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className={`grid h-7 w-7 place-items-center rounded-full ${critical ? "bg-destructive text-white" : `bg-muted/60 ${color}`}`}>{icon}</span>
      <span className="text-[10px] font-medium tabular-nums text-foreground">{value}</span>
    </div>
  );
}


function PatientsPage() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [tier, setTier] = useState<(typeof TIERS)[number]>("All");

  const filtered = useMemo(() => {
    return PATIENTS.filter((p) => {
      if (tier !== "All" && p.riskTier !== tier) return false;
      if (q && !`${p.name} ${p.mrn} ${p.program}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, tier]);

  return (
    <>
      <PageHeader
        title="Patients"
        subtitle={`${filtered.length} of ${PATIENTS.length} patients across active programs`}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("Export started", { description: `${filtered.length} patient records · CSV` })} className="hidden sm:inline-flex"><Download className="mr-1.5 h-4 w-4" />Export</Button>
            <FormDialog
              trigger={<Button size="sm" className="gradient-brand text-white"><Plus className="mr-1.5 h-4 w-4" />Enroll patient</Button>}
              title="Enroll new patient"
              description="Create a patient record and send an onboarding invite."
              submitLabel="Send invite"
              successMessage="Patient enrollment invite sent"
              fields={[
                { name: "name", label: "Full name", placeholder: "Jane Patterson", required: true },
                { name: "email", label: "Email", placeholder: "jane@example.com", type: "email", required: true },
                { name: "program", label: "Program", placeholder: "Longevity Core / Metabolic Reset / …", required: true },
                { name: "physician", label: "Primary physician", placeholder: "Dr. Marcus Whitfield", required: true },
              ]}
            />
          </>
        }
      />
      <PageBody className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, MRN, or program…" className="h-10 pl-9" />
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
            {TIERS.map((t) => (
              <button
                key={t}
                onClick={() => setTier(t)}
                className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors ${tier === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm"><Filter className="mr-1.5 h-4 w-4" />More filters</Button>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-semibold">Patient</th>
                  <th className="hidden px-5 py-3 text-left font-semibold lg:table-cell">Program</th>
                  <th className="px-5 py-3 text-left font-semibold">Risk</th>
                  <th className="hidden px-5 py-3 text-left font-semibold xl:table-cell">Vitals</th>

                  <th className="hidden px-5 py-3 text-left font-semibold lg:table-cell">Adherence</th>
                  <th className="hidden px-5 py-3 text-left font-semibold md:table-cell">Physician</th>
                  <th className="hidden px-5 py-3 text-left font-semibold sm:table-cell">Next visit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((p) => (
                  <tr key={p.id} onClick={() => navigate({ to: "/app/patients/$id", params: { id: p.id } })} className="cursor-pointer hover:bg-muted/40">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-primary">{p.initials}</span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{p.name}</p>
                          <p className="text-[11px] text-muted-foreground">{p.mrn} · {p.age}{p.sex}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden px-5 py-3 text-muted-foreground lg:table-cell">{p.program}</td>
                    <td className="px-5 py-3"><StatusPill status={p.riskTier} /></td>
                    <td className="hidden px-5 py-3 xl:table-cell">
                      <div className="flex items-center gap-4">
                        <VitalStat icon={<Heart className="h-4 w-4 fill-current" />} value={p.vitals.hr} color="text-rose-500" critical={p.vitals.hr > 100} />
                        <VitalStat icon={<Activity className="h-4 w-4" />} value={p.vitals.spo2} color="text-cyan-500" />
                        <VitalStat icon={<Droplet className="h-4 w-4 fill-current" />} value={p.vitals.bp} color="text-red-500" />
                        <VitalStat icon={<Thermometer className="h-4 w-4" />} value={p.vitals.tempF} color="text-amber-500" />
                        <VitalStat icon={<Scale className="h-4 w-4" />} value={p.vitals.weightLb} color="text-sky-500" />
                        <VitalStat icon={<Wind className="h-4 w-4" />} value={p.vitals.respRate} color="text-violet-500" />
                      </div>
                    </td>

                    <td className="hidden px-5 py-3 lg:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                          <div className={`h-full rounded-full ${p.adherence > 85 ? "bg-[color:var(--success)]" : p.adherence > 70 ? "bg-[color:var(--warning)]" : "bg-destructive"}`} style={{ width: `${p.adherence}%` }} />
                        </div>
                        <span className="text-xs tabular-nums">{p.adherence}%</span>
                      </div>
                    </td>
                    <td className="hidden px-5 py-3 text-xs text-muted-foreground md:table-cell">{p.physician}</td>
                    <td className="hidden px-5 py-3 text-xs text-muted-foreground tabular-nums sm:table-cell">{p.nextVisit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border px-5 py-3 text-xs text-muted-foreground">
            <span>Showing 1–{filtered.length} of {PATIENTS.length}</span>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" disabled className="h-7 text-xs">Previous</Button>
              <Button variant="outline" size="sm" className="h-7 text-xs">Next</Button>
            </div>
          </div>
        </div>
      </PageBody>
    </>
  );
}
