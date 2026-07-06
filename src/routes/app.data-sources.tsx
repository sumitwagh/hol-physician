import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageBody, StatusPill, KpiCard } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DATA_SOURCES, INGESTION_TIMELINE, type DataSource } from "@/lib/mock-data";
import { Database, Upload, RefreshCw, Search, Activity, Layers, Watch, FileText, Smartphone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/data-sources")({
  component: DataSourcesPage,
});

const CATEGORIES = ["All", "Lab", "Imaging", "Wearable", "Mobile Health", "Intake", "Upload"] as const;

const ICONS: Record<DataSource["category"], typeof Activity> = {
  Lab: FileText,
  Imaging: Layers,
  Wearable: Watch,
  "Mobile Health": Smartphone,
  Intake: Activity,
  Upload: Upload,
};

function DataSourcesPage() {
  const [tab, setTab] = useState<(typeof CATEGORIES)[number]>("All");
  const [q, setQ] = useState("");

  const filtered = DATA_SOURCES.filter((s) => {
    if (tab !== "All" && s.category !== tab) return false;
    if (q && !`${s.name} ${s.notes}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const totalRecords = DATA_SOURCES.reduce((sum, s) => sum + s.recordsToday, 0);
  const connected = DATA_SOURCES.filter((s) => s.status === "Connected").length;
  const degraded = DATA_SOURCES.filter((s) => s.status === "Degraded" || s.status === "Disconnected").length;

  return (
    <>
      <PageHeader
        title="Data Sources"
        subtitle="Unified longitudinal health record · every record is source-tagged and auditable"
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.success("Manual upload opened")}>
              <Upload className="mr-1.5 h-4 w-4" />Upload historical
            </Button>
            <Button size="sm" className="gradient-brand text-white" onClick={() => toast.success("Full sync started")}>
              <RefreshCw className="mr-1.5 h-4 w-4" />Sync all
            </Button>
          </>
        }
      />
      <PageBody className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard label="Sources connected" value={`${connected}/${DATA_SOURCES.length}`} delta={`${degraded} need attention`} trend={degraded > 0 ? "down" : "up"} icon={<Database className="h-4 w-4" />} />
          <KpiCard label="Records ingested today" value={totalRecords.toLocaleString()} delta="+18% vs yesterday" icon={<Activity className="h-4 w-4" />} />
          <KpiCard label="Patients with wearables" value="71 / 84" delta="85% coverage" icon={<Watch className="h-4 w-4" />} />
          <KpiCard label="Manual review queue" value="1" delta="OCR needs verification" trend="flat" icon={<FileText className="h-4 w-4" />} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sources…" className="h-10 pl-9" />
          </div>
          <Tabs value={tab} onValueChange={(v) => setTab(v as (typeof CATEGORIES)[number])}>
            <TabsList className="h-10 flex-wrap">
              {CATEGORIES.map((c) => (
                <TabsTrigger key={c} value={c} className="text-xs">{c}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-3">
            {filtered.map((s) => {
              const Icon = ICONS[s.category];
              return (
                <div key={s.id} className="rounded-xl border border-border bg-card p-4 hover:shadow-[var(--shadow-md)] transition-shadow">
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{s.name}</p>
                        <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{s.category}</span>
                        <StatusPill status={s.status} />
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{s.notes}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span>Method: <b className="text-foreground">{s.method}</b></span>
                        <span>Last sync: <b className="text-foreground">{s.lastSync}</b></span>
                        <span>Records today: <b className="tabular-nums text-foreground">{s.recordsToday.toLocaleString()}</b></span>
                        <span>Patients: <b className="tabular-nums text-foreground">{s.patientsCovered}</b></span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button size="sm" variant="outline" onClick={() => toast.success(`${s.name} sync triggered`)}>
                        <RefreshCw className="mr-1 h-3.5 w-3.5" />Sync
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => toast.info(`${s.name} settings opened`)}>Configure</Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Ingestion timeline</p>
              <span className="text-[11px] text-muted-foreground">Today</span>
            </div>
            <ol className="mt-4 space-y-4">
              {INGESTION_TIMELINE.map((e) => (
                <li key={e.id} className="relative pl-5">
                  <span className="absolute left-0 top-1.5 h-2 w-2 rounded-full bg-primary" />
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-mono">{e.ts}</span>
                    <StatusPill status={e.status} />
                  </div>
                  <p className="mt-1 text-sm font-medium">{e.type} · {e.patient}</p>
                  <p className="text-xs text-muted-foreground">{e.source} · {e.detail}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 rounded-lg bg-muted/50 p-3 text-[11px] text-muted-foreground">
              Every record retains its source, ingestion timestamp, and normalization version for full auditability.
            </p>
          </div>
        </div>
      </PageBody>
    </>
  );
}