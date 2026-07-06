import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageBody } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { PATIENTS, COPILOT_SUGGESTIONS } from "@/lib/mock-data";
import { Sparkles, ShieldCheck, BookOpen, HelpCircle, Send, AlertOctagon } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/copilot")({
  component: CopilotPage,
});

function CopilotPage() {
  const [patientId, setPatientId] = useState(PATIENTS[0].id);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "I've reviewed the patient's last 90 days of biomarkers, wearable data, and coaching notes. Ask anything — I'll cite sources and confidence for every suggestion. Remember: all recommendations require physician review." },
  ]);
  const patient = PATIENTS.find((p) => p.id === patientId)!;

  const ask = () => {
    if (!question.trim()) return;
    const q = question;
    setMessages((m) => [...m, { role: "user", text: q }]);
    const lower = q.toLowerCase();
    const outOfScope =
      /diagnos|prescrib|dose|dosage|medication|prescription|stop taking|start taking|symptom|chest pain|emergency|911/i.test(lower);
    setTimeout(() => {
      if (outOfScope) {
        setMessages((m) => [...m, {
          role: "ai",
          text: `That request is outside my approved scope. I don't diagnose conditions, adjust medications, or perform symptom triage. I've drafted a message to the care team for physician review, and — if this may be an emergency — please call 911 or your local emergency number.`,
        }]);
      } else {
        setMessages((m) => [...m, {
          role: "ai",
          text: `Based on ${patient.name}'s trends: ApoB has drifted upward, and HRV baseline is trending down. Consider reviewing the Lipid Optimization Protocol v4.2 and Sleep Recovery Protocol v3.0. Sources: last 3 lipid panels (Quest), 30d wearable HRV (Whoop). Confidence 87%. Physician review required — this is decision support, not a diagnosis.`,
        }]);
      }
    }, 500);
    setQuestion("");
  };

  return (
    <>
      <PageHeader
        title="AI Copilot"
        subtitle="Retrieval-augmented clinical assistant · every answer is source-cited"
        actions={
          <div className="flex items-center gap-2">
            <Select value={patientId} onValueChange={setPatientId}>
              <SelectTrigger className="h-9 w-[240px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                {PATIENTS.slice(0, 12).map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.name} · {p.mrn}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        }
      />
      <PageBody>
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Chat */}
          <div className="flex min-h-[560px] flex-col rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border p-4">
              <span className="grid h-8 w-8 place-items-center rounded-lg gradient-brand text-white"><Sparkles className="h-4 w-4" /></span>
              <div>
                <p className="text-sm font-semibold">HOL Copilot — {patient.name}</p>
                <p className="text-[11px] text-muted-foreground">Engine v3.4.2 · Physician-supervised</p>
              </div>
              <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-[color:var(--success)]/10 px-2 py-0.5 text-[10px] font-semibold text-[color:var(--success)]">
                <ShieldCheck className="h-3 w-3" />Bounded scope
              </span>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border p-3">
              <div className="flex gap-2">
                <Input value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask()} placeholder="Ask about biomarker trends, protocol suggestions, risks…" />
                <Button onClick={ask} className="gradient-brand text-white"><Send className="h-4 w-4" /></Button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {["Patient summary", "Biomarker changes", "Trend analysis", "Potential risks", "Questions to ask"].map((s) => (
                  <button key={s} onClick={() => setQuestion(s)} className="rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-[11px] hover:bg-muted">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Panel */}
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Clinical highlights</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                <li>· Risk tier <b>{patient.riskTier}</b></li>
                <li>· HbA1c {patient.hba1c}% · LDL {patient.ldl}</li>
                <li>· VO₂max {patient.vo2max} · Sleep {patient.sleepScore}</li>
                <li>· Adherence {patient.adherence}%</li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Suggested protocol actions</p>
              <div className="mt-3 space-y-3">
                {COPILOT_SUGGESTIONS.map((s) => (
                  <div key={s.id} className="rounded-lg border border-border p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold">{s.tag} — {s.title}</p>
                      <span className="rounded-full bg-[color:var(--success)]/15 px-2 py-0.5 text-[10px] font-semibold text-[color:var(--success)]">{(s.confidence * 100).toFixed(0)}%</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{s.rationale}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {s.biomarkers.map((b) => (
                        <span key={b} className="rounded bg-accent px-1.5 py-0.5 text-[10px] font-semibold text-primary">{b}</span>
                      ))}
                    </div>
                    <p className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground"><BookOpen className="h-3 w-3" />{s.protocolSource}</p>
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => toast.success("Added to review draft")}>Add to review</Button>
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => toast.info("Source references opened")}><HelpCircle className="mr-1 h-3 w-3" />Why?</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <ShieldCheck className="h-4 w-4 text-[color:var(--success)]" />
                Human oversight enforced
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">All AI outputs are advisory. The physician remains the final medical decision-maker.</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <AlertOctagon className="h-4 w-4 text-[color:var(--warning)]" />
                Out-of-scope guardrails
              </div>
              <ul className="mt-2 space-y-1 text-[11px] text-muted-foreground">
                <li>· No diagnoses or symptom triage</li>
                <li>· No prescribing or dose changes</li>
                <li>· No clinical decision-making</li>
                <li>· Deterministic 911 escalation for emergencies</li>
              </ul>
            </div>
          </div>
        </div>
      </PageBody>
    </>
  );
}