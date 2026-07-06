import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageBody, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { REVIEW_QUEUE, type ReviewItem, type ReviewStatus } from "@/lib/mock-data";
import {
  CheckCircle2, XCircle, Edit3, MessageSquare, HeartHandshake, Sparkles, Search, Filter, ShieldCheck, Clock,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/ai-review")({
  component: ReviewQueue,
});

const TABS: (ReviewStatus | "All")[] = ["All", "Pending", "Urgent", "Needs Revision", "Approved", "Rejected"];

function ReviewQueue() {
  const navigate = useNavigate();
  const [items, setItems] = useState<ReviewItem[]>(REVIEW_QUEUE);
  const [tab, setTab] = useState<ReviewStatus | "All">("All");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [reviewItem, setReviewItem] = useState<ReviewItem | null>(null);

  const filtered = items.filter((r) => {
    if (tab !== "All" && r.status !== tab) return false;
    if (q && !`${r.patient} ${r.reportType} ${r.id}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const setStatus = (ids: string[], status: ReviewStatus, label: string) => {
    setItems((prev) => prev.map((r) => (ids.includes(r.id) ? { ...r, status } : r)));
    setSelected([]);
    toast.success(`${ids.length} report${ids.length > 1 ? "s" : ""} ${label}`, { description: "Action logged to audit trail" });
  };

  const toggleSel = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <>
      <PageHeader
        title="AI Review Queue"
        subtitle="Physician sign-off required before any report is released to patients"
        actions={
          <>
            {selected.length > 0 && (
              <>
                <Button variant="outline" size="sm" onClick={() => setStatus(selected, "Approved", "approved")}>
                  <CheckCircle2 className="mr-1.5 h-4 w-4" />Bulk approve ({selected.length})
                </Button>
                <Button variant="outline" size="sm" onClick={() => setStatus(selected, "Rejected", "rejected")}>
                  <XCircle className="mr-1.5 h-4 w-4" />Reject
                </Button>
              </>
            )}
            <Button size="sm" className="gradient-brand text-white" onClick={() => toast.success("AI digest queued")}>
              <Sparkles className="mr-1.5 h-4 w-4" />Generate report
            </Button>
          </>
        }
      />
      <PageBody className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search patient, report type, or ID…" className="h-10 pl-9" />
          </div>
          <Button variant="outline" size="sm"><Filter className="mr-1.5 h-4 w-4" />Filters</Button>
        </div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as ReviewStatus | "All")}>
          <TabsList className="h-10 flex-wrap">
            {TABS.map((t) => (
              <TabsTrigger key={t} value={t} className="text-xs">
                {t}
                <span className="ml-1.5 rounded bg-muted px-1.5 text-[10px] tabular-nums">
                  {t === "All" ? items.length : items.filter((r) => r.status === t).length}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="space-y-3">
          {filtered.map((r) => (
            <div key={r.id} className="rounded-xl border border-border bg-card p-4 hover:shadow-[var(--shadow-md)] transition-shadow">
              <div className="flex flex-wrap items-start gap-4">
                <input
                  type="checkbox"
                  checked={selected.includes(r.id)}
                  onChange={() => toggleSel(r.id)}
                  className="mt-1.5 h-4 w-4 accent-[color:var(--primary)]"
                  onClick={(e) => e.stopPropagation()}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{r.patient}</p>
                    <span className="font-mono text-[11px] text-muted-foreground">{r.id}</span>
                    <StatusPill status={r.priority} />
                    <StatusPill status={r.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{r.reportType} · {r.riskCategory}</p>
                  <p className="mt-2 text-sm">{r.summary}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" />AI confidence <b className="tabular-nums text-foreground">{(r.aiConfidence * 100).toFixed(0)}%</b></span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />Est. {r.eta} min</span>
                    <span>Generated {r.generatedAt}</span>
                    <span>Assigned {r.assigned}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" className="gradient-brand text-white" onClick={() => setReviewItem(r)}>Open</Button>
                  <Button size="sm" variant="outline" onClick={() => setStatus([r.id], "Approved", "approved")}><CheckCircle2 className="mr-1 h-4 w-4" />Approve</Button>
                  <Button size="sm" variant="outline" onClick={() => setStatus([r.id], "Needs Revision", "flagged for revision")}><Edit3 className="mr-1 h-4 w-4" />Edit</Button>
                  <Button size="sm" variant="outline" onClick={() => setStatus([r.id], "Rejected", "rejected")}><XCircle className="mr-1 h-4 w-4" />Reject</Button>
                  <Button size="sm" variant="ghost" onClick={() => toast.info("Request sent", { description: "More information requested from care team" })}><MessageSquare className="mr-1 h-4 w-4" />More info</Button>
                  <Button size="sm" variant="ghost" onClick={() => toast.success("Sent to coach")}><HeartHandshake className="mr-1 h-4 w-4" />To coach</Button>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
              No reports in this bucket. Great job keeping the queue clear.
            </div>
          )}
        </div>
      </PageBody>

      <ReportReviewDialog
        item={reviewItem}
        onClose={() => setReviewItem(null)}
        onAction={(status, label) => { if (reviewItem) setStatus([reviewItem.id], status, label); setReviewItem(null); }}
        onOpenPatient={(pid) => { setReviewItem(null); navigate({ to: "/app/patients/$id", params: { id: pid } }); }}
      />
    </>
  );
}

function ReportReviewDialog({
  item, onClose, onAction, onOpenPatient,
}: {
  item: ReviewItem | null;
  onClose: () => void;
  onAction: (status: ReviewStatus, label: string) => void;
  onOpenPatient: (id: string) => void;
}) {
  const [note, setNote] = useState("");
  if (!item) return null;
  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle>{item.reportType} · {item.patient}</DialogTitle>
          <DialogDescription>Physician review · {item.id} · Generated {item.generatedAt}</DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          {/* Left: report */}
          <div className="space-y-4">
            <section>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Optimization goals</h4>
              <ul className="mt-2 space-y-1 text-sm">
                <li>· Improve cardiometabolic markers (ApoB, hsCRP)</li>
                <li>· Increase VO₂max by 8% over 12 weeks</li>
                <li>· Stabilize glycemic response (time-in-range &gt; 85%)</li>
              </ul>
            </section>
            <section>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Lifestyle summary</h4>
              <p className="mt-2 text-sm">Sleep 6h 48m avg (target 7h 30m). 4x/wk strength + 2x/wk zone-2. Nutrition adherence 82%.</p>
            </section>
            <section>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Biomarker trends</h4>
              <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                <TrendCell label="ApoB" value="108 mg/dL" delta="+26" bad />
                <TrendCell label="LDL" value="142 mg/dL" delta="+14" bad />
                <TrendCell label="HDL" value="52 mg/dL" delta="+2" />
                <TrendCell label="HbA1c" value="5.6%" delta="-0.1" />
                <TrendCell label="hsCRP" value="2.4 mg/L" delta="+0.9" bad />
                <TrendCell label="Vitamin D" value="41 ng/mL" delta="+6" />
              </div>
            </section>
            <section>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Protocol recommendations</h4>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="rounded border border-border p-3">
                  <p className="font-semibold">Suggested — Tighten lipid protocol</p>
                  <p className="text-xs text-muted-foreground">Add ezetimibe 10 mg; recheck ApoB in 8 weeks.</p>
                </li>
                <li className="rounded border border-border p-3">
                  <p className="font-semibold">Consider — Anti-inflammatory nutrition plan</p>
                  <p className="text-xs text-muted-foreground">Referral to Coach Renee Vasquez for structured plan.</p>
                </li>
              </ul>
            </section>
          </div>

          {/* Right: AI explainability */}
          <div className="space-y-4 rounded-lg border border-border bg-muted/40 p-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">AI explanation</p>
              <p className="mt-1 text-sm">Recommendation derived from trend analysis over 3 consecutive cycles combined with published HOL Lipid Optimization Protocol v4.2.</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Supporting evidence</p>
              <ul className="mt-1 space-y-1 text-xs">
                <li>· Quest lipid panel · 2026-07-01</li>
                <li>· Wearable HRV cluster · 2026-06-15 → 2026-07-05</li>
                <li>· CGM 14-day sample · 2026-06-20</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Protocol references</p>
              <ul className="mt-1 space-y-1 text-xs">
                <li>· HOL Lipid Optimization v4.2</li>
                <li>· AHA 2024 guideline update — secondary prevention</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">AI confidence</p>
              <div className="mt-1 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-[color:var(--success)]" style={{ width: `${item.aiConfidence * 100}%` }} />
                </div>
                <span className="text-xs font-semibold tabular-nums">{(item.aiConfidence * 100).toFixed(0)}%</span>
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground italic">Physician review required. AI does not make diagnoses.</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Physician notes</p>
              <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add clinical notes or revision reason…" className="mt-1 min-h-[80px]" />
            </div>
          </div>
        </div>

        <DialogFooter className="flex-wrap gap-2">
          <Button variant="ghost" onClick={() => onOpenPatient(item.patientId)}>Open patient</Button>
          <Button variant="outline" onClick={() => { toast.success("Draft saved"); onClose(); }}>Save draft</Button>
          <Button variant="outline" onClick={() => onAction("Rejected", "rejected")}><XCircle className="mr-1 h-4 w-4" />Reject</Button>
          <Button variant="outline" onClick={() => onAction("Needs Revision", "flagged for revision")}><Edit3 className="mr-1 h-4 w-4" />Request revision</Button>
          <Button className="gradient-brand text-white" onClick={() => onAction("Approved", "approved & signed off")}><CheckCircle2 className="mr-1 h-4 w-4" />Approve & sign</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function TrendCell({ label, value, delta, bad }: { label: string; value: string; delta: string; bad?: boolean }) {
  return (
    <div className="rounded border border-border p-2.5">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-0.5 font-semibold tabular-nums">{value}</p>
      <p className={`text-[11px] tabular-nums ${bad ? "text-destructive" : "text-[color:var(--success)]"}`}>{delta}</p>
    </div>
  );
}