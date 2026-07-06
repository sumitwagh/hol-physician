import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageBody, StatusPill, KpiCard } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AUDIT_LOG, COMPLIANCE_CONTROLS } from "@/lib/mock-data";
import { ShieldCheck, Download, Search, Lock, KeyRound, FileCheck2, AlertOctagon } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/audit")({
  component: AuditPage,
});

function AuditPage() {
  const [q, setQ] = useState("");
  const filtered = AUDIT_LOG.filter((a) =>
    !q || `${a.physician} ${a.patient} ${a.action} ${a.reportVersion}`.toLowerCase().includes(q.toLowerCase())
  );
  const enabled = COMPLIANCE_CONTROLS.filter((c) => c.status === "Enabled").length;

  return (
    <>
      <PageHeader
        title="Audit & Compliance"
        subtitle="HIPAA-aligned, SOC 2 Type II readiness · every action is immutably logged"
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("SOC 2 evidence bundle exported")}>
              <Download className="mr-1.5 h-4 w-4" />Export evidence
            </Button>
            <Button size="sm" className="gradient-brand text-white" onClick={() => toast.success("Incident response drill scheduled")}>
              <AlertOctagon className="mr-1.5 h-4 w-4" />Run IR drill
            </Button>
          </>
        }
      />
      <PageBody className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard label="Controls enabled" value={`${enabled}/${COMPLIANCE_CONTROLS.length}`} delta="Healthy" icon={<ShieldCheck className="h-4 w-4" />} />
          <KpiCard label="Encryption" value="AES-256" delta="At rest & TLS 1.3" icon={<Lock className="h-4 w-4" />} />
          <KpiCard label="MFA enrollment" value="100%" delta="All clinical roles" icon={<KeyRound className="h-4 w-4" />} />
          <KpiCard label="Audit retention" value="6 yr" delta="Immutable log" icon={<FileCheck2 className="h-4 w-4" />} />
        </div>

        <Tabs defaultValue="log" className="space-y-4">
          <TabsList>
            <TabsTrigger value="log">Activity log</TabsTrigger>
            <TabsTrigger value="controls">Security controls</TabsTrigger>
            <TabsTrigger value="rbac">Access & roles</TabsTrigger>
          </TabsList>

          <TabsContent value="log" className="space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search physician, patient, report, action…" className="h-10 pl-9" />
            </div>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <table className="w-full text-sm">
                <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2 text-left">Timestamp</th>
                    <th className="px-4 py-2 text-left">Actor</th>
                    <th className="px-4 py-2 text-left">Patient</th>
                    <th className="px-4 py-2 text-left">Action</th>
                    <th className="px-4 py-2 text-left">Report / AI</th>
                    <th className="px-4 py-2 text-left">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((a) => (
                    <tr key={a.id} className="border-t border-border">
                      <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{a.ts}</td>
                      <td className="px-4 py-2 font-medium">{a.physician}</td>
                      <td className="px-4 py-2">{a.patient}</td>
                      <td className="px-4 py-2"><StatusPill status={a.action} /></td>
                      <td className="px-4 py-2 text-xs"><span className="font-mono">{a.reportVersion}</span> · AI v{a.aiVersion}</td>
                      <td className="px-4 py-2 text-xs text-muted-foreground">{a.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-muted-foreground">Entries are cryptographically chained and retained for 6 years per HIPAA § 164.316(b)(2)(i).</p>
          </TabsContent>

          <TabsContent value="controls">
            <div className="grid gap-3 md:grid-cols-2">
              {COMPLIANCE_CONTROLS.map((c) => (
                <div key={c.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.framework}</p>
                    </div>
                    <StatusPill status={c.status} />
                  </div>
                  <p className="mt-2 text-sm">{c.detail}</p>
                  <p className="mt-2 text-[11px] text-muted-foreground">Last verified {c.lastVerified}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="rbac">
            <div className="grid gap-3 md:grid-cols-2">
              {[
                { role: "Physician", scope: "Full clinical record, AI review, sign-off, patient messaging", count: 6 },
                { role: "Coach", scope: "Assigned patients only, coaching notes, secure messaging", count: 4 },
                { role: "Operations", scope: "Practice analytics, usage metering, no PHI in exports", count: 3 },
                { role: "Patient", scope: "Own record, physician-approved reports, bounded assistant", count: 84 },
              ].map((r) => (
                <div key={r.role} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{r.role}</p>
                    <span className="rounded bg-accent px-2 py-0.5 text-[11px] font-semibold text-primary">{r.count} users</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{r.scope}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4 text-xs text-muted-foreground">
              <b className="text-foreground">Break-glass access</b> — Emergency PHI access requires dual physician approval and generates a Sev 1 audit event with 24h review SLA.
            </div>
          </TabsContent>
        </Tabs>
      </PageBody>
    </>
  );
}