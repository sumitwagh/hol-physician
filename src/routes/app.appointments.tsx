import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageHeader, PageBody, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Calendar, Plus, Video, MapPin } from "lucide-react";
import { APPOINTMENTS, PATIENTS } from "@/lib/mock-data";
import { FormDialog } from "@/components/form-dialog";
import { toast } from "sonner";

export const Route = createFileRoute("/app/appointments")({
  component: AppointmentsPage,
});

function AppointmentsPage() {
  const days = ["2026-06-26", "2026-06-27"];
  const navigate = useNavigate();

  const openVisit = (patientName: string) => {
    const match = PATIENTS.find((p) => p.name === patientName);
    if (match) {
      navigate({ to: "/app/patients/$id", params: { id: match.id } });
    } else {
      toast.info("Opening visit", { description: `${patientName} · visit details` });
    }
  };

  return (
    <>
      <PageHeader
        title="Schedule"
        subtitle="Upcoming visits across telehealth and in-person"
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => toast.info("Week view", { description: "Switched to weekly calendar layout." })}><Calendar className="mr-1.5 h-4 w-4" />Week view</Button>
            <FormDialog
              trigger={<Button size="sm" className="gradient-brand text-white"><Plus className="mr-1.5 h-4 w-4" />New visit</Button>}
              title="Schedule new visit"
              description="Book a telehealth or in-person appointment."
              submitLabel="Schedule"
              successMessage="Visit scheduled"
              fields={[
                { name: "patient", label: "Patient", placeholder: "Search patients…", required: true },
                { name: "type", label: "Visit type", placeholder: "Follow-up · Optimization review · Intake", required: true },
                { name: "datetime", label: "Date & time", type: "datetime-local", required: true },
                { name: "mode", label: "Mode", placeholder: "Telehealth or In-person", required: true },
              ]}
            />
          </>
        }
      />
      <PageBody className="space-y-6">
        {days.map((d) => {
          const items = APPOINTMENTS.filter((a) => a.time.startsWith(d));
          const date = new Date(d);
          return (
            <section key={d}>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} · {items.length} visits
              </h2>
              <div className="space-y-2">
                {items.map((a) => (
                  <div key={a.id} className="grid grid-cols-[80px_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-border bg-card p-4 hover:shadow-[var(--shadow-md)]">
                    <div className="text-center">
                      <p className="text-lg font-bold tabular-nums">{a.time.slice(11, 16)}</p>
                      <p className="text-[11px] text-muted-foreground">{a.duration} min</p>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-semibold">{a.patient}</p>
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          {a.mode === "Telehealth" ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                          {a.mode}
                        </span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">{a.type} · {a.physician}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusPill status={a.status} />
                      <Button variant="outline" size="sm" onClick={() => openVisit(a.patient)} className="hidden md:inline-flex">Open</Button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </PageBody>
    </>
  );
}
