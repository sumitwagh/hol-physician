import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, PageBody, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Plus, FlaskConical } from "lucide-react";
import { LAB_ORDERS } from "@/lib/mock-data";
import { FormDialog } from "@/components/form-dialog";

export const Route = createFileRoute("/app/labs")({
  component: LabsPage,
});

function LabsPage() {
  return (
    <>
      <PageHeader
        title="Labs & diagnostics"
        subtitle="Active lab orders across Quest, LabCorp, BodySpec, Dexcom, OmegaQuant"
        actions={
          <FormDialog
            trigger={<Button size="sm" className="gradient-brand text-white"><Plus className="mr-1.5 h-4 w-4" />Order panel</Button>}
            title="Order new lab panel"
            description="Send the requisition to the patient's preferred lab."
            submitLabel="Submit order"
            successMessage="Lab order submitted"
            fields={[
              { name: "patient", label: "Patient", placeholder: "Patient name or MRN", required: true },
              { name: "panel", label: "Panel", placeholder: "Comprehensive Metabolic + Lipid + HbA1c", required: true },
              { name: "lab", label: "Lab", placeholder: "Quest · LabCorp · BodySpec", required: true },
              { name: "priority", label: "Priority", placeholder: "Routine · STAT", required: true },
            ]}
          />
        }
      />
      <PageBody>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left font-semibold">Order</th>
                  <th className="px-5 py-3 text-left font-semibold">Patient</th>
                  <th className="hidden px-5 py-3 text-left font-semibold lg:table-cell">Panel</th>
                  <th className="hidden px-5 py-3 text-left font-semibold md:table-cell">Lab</th>
                  <th className="hidden px-5 py-3 text-left font-semibold sm:table-cell">Ordered</th>
                  <th className="px-5 py-3 text-left font-semibold">Status</th>
                  <th className="px-5 py-3 text-left font-semibold">Flags</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {LAB_ORDERS.map((l) => (
                  <tr key={l.id} className="hover:bg-muted/40">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-primary"><FlaskConical className="h-4 w-4" /></span>
                        <span className="font-mono text-xs">{l.id}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-semibold">{l.patient}</td>
                    <td className="hidden px-5 py-3 text-muted-foreground lg:table-cell">{l.panel}</td>
                    <td className="hidden px-5 py-3 text-muted-foreground md:table-cell">{l.lab}</td>
                    <td className="hidden px-5 py-3 text-muted-foreground tabular-nums sm:table-cell">{l.ordered}</td>
                    <td className="px-5 py-3"><StatusPill status={l.status} /></td>
                    <td className="px-5 py-3">
                      {l.flagged > 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-[11px] font-semibold text-destructive">
                          {l.flagged} flagged
                        </span>
                      ) : <span className="text-xs text-muted-foreground">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageBody>
    </>
  );
}
