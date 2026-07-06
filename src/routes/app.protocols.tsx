import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageBody, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PROTOCOLS } from "@/lib/mock-data";
import { Search, Filter, BookOpen, ChevronRight, Plus } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/protocols")({
  component: ProtocolsPage,
});

function ProtocolsPage() {
  const [q, setQ] = useState("");
  const list = PROTOCOLS.filter((p) => !q || `${p.name} ${p.category} ${p.owner}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHeader
        title="Protocol Library"
        subtitle="Version-controlled clinical protocols powering the AI engine"
        actions={
          <Button size="sm" className="gradient-brand text-white" onClick={() => toast.success("Protocol draft created")}>
            <Plus className="mr-1.5 h-4 w-4" />New protocol
          </Button>
        }
      />
      <PageBody className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search protocols by name, category, owner…" className="h-10 pl-9" />
          </div>
          <Button variant="outline" size="sm"><Filter className="mr-1.5 h-4 w-4" />Filters</Button>
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Protocol</th>
                <th className="hidden px-5 py-3 text-left font-semibold sm:table-cell">Version</th>
                <th className="hidden px-5 py-3 text-left font-semibold md:table-cell">Owner</th>
                <th className="hidden px-5 py-3 text-left font-semibold lg:table-cell">Effective</th>
                <th className="hidden px-5 py-3 text-left font-semibold lg:table-cell">Refs</th>
                <th className="px-5 py-3 text-left font-semibold">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list.map((p) => (
                <tr key={p.id} className="hover:bg-muted/40 cursor-pointer" onClick={() => toast.info(`${p.name} · version history opened`)}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-primary"><BookOpen className="h-4 w-4" /></span>
                      <div>
                        <p className="font-semibold">{p.name}</p>
                        <p className="text-[11px] text-muted-foreground">{p.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-5 py-3 font-mono text-xs sm:table-cell">{p.version}</td>
                  <td className="hidden px-5 py-3 text-muted-foreground md:table-cell">{p.owner}</td>
                  <td className="hidden px-5 py-3 tabular-nums text-muted-foreground lg:table-cell">{p.effective}</td>
                  <td className="hidden px-5 py-3 tabular-nums lg:table-cell">{p.references}</td>
                  <td className="px-5 py-3"><StatusPill status={p.status} /></td>
                  <td className="px-5 py-3 text-right"><ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageBody>
    </>
  );
}