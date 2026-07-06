import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, PageBody, StatusPill } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Paperclip } from "lucide-react";
import { MESSAGES } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/messages")({
  component: MessagesPage,
});

function MessagesPage() {
  const [active, setActive] = useState(MESSAGES[0]);
  return (
    <>
      <PageHeader title="Inbox" subtitle={`${MESSAGES.filter(m=>m.unread).length} unread · ${MESSAGES.length} total`} />
      <PageBody className="!p-0">
        <div className="grid h-[calc(100vh-180px)] grid-cols-1 md:grid-cols-[340px_minmax(0,1fr)]">
          <aside className="overflow-y-auto border-r border-border bg-card">
            {MESSAGES.map((m) => (
              <button
                key={m.id} onClick={() => setActive(m)}
                className={cn("flex w-full gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-muted/40",
                  active.id === m.id && "bg-accent/40")}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-primary">
                  {m.from.split(" ").map(s=>s[0]).slice(0,2).join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className={cn("truncate text-sm", m.unread ? "font-bold" : "font-medium")}>{m.from}</p>
                    <span className="shrink-0 text-[11px] text-muted-foreground">{m.time}</span>
                  </div>
                  <p className="truncate text-xs font-medium">{m.subject}</p>
                  <p className="truncate text-xs text-muted-foreground">{m.preview}</p>
                  {m.priority !== "Normal" && <div className="mt-1"><StatusPill status={m.priority} /></div>}
                </div>
              </button>
            ))}
          </aside>

          <section className="flex flex-col bg-background">
            <div className="border-b border-border bg-card px-6 py-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{active.subject}</h2>
                  <p className="text-xs text-muted-foreground">From {active.from} · {active.time}</p>
                </div>
                {active.priority !== "Normal" && <StatusPill status={active.priority} />}
              </div>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <div className="max-w-2xl rounded-xl border border-border bg-card p-4">
                <p className="text-sm leading-relaxed">{active.preview} I wanted to follow up on the recommendations from our last visit. Everything's been going well overall but I have a few specific questions about the timing and dosing. Let me know when's a good time to discuss.</p>
              </div>
              <div className="ml-auto max-w-2xl rounded-xl gradient-brand p-4 text-white">
                <p className="text-sm leading-relaxed">Thanks for reaching out. Your latest labs look encouraging — let's review on Thursday's call. In the meantime, continue the current protocol.</p>
                <p className="mt-2 text-xs text-white/70">You · 2 min ago</p>
              </div>
            </div>
            <div className="border-t border-border bg-card p-4">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon"><Paperclip className="h-4 w-4" /></Button>
                <Input placeholder="Type a secure message…" className="h-11 flex-1" />
                <Button size="icon" className="h-11 w-11 gradient-brand"><Send className="h-4 w-4 text-white" /></Button>
              </div>
            </div>
          </section>
        </div>
      </PageBody>
    </>
  );
}
