import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 border-b border-border bg-card px-4 py-5 sm:px-6 lg:px-8">
      <div className="min-w-0">
        <h1 className="truncate text-xl font-bold tracking-tight sm:text-2xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

export function PageBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("px-4 py-6 sm:px-6 lg:px-8", className)}>{children}</div>;
}

interface KpiProps {
  label: string;
  value: string | number;
  delta?: string;
  trend?: "up" | "down" | "flat";
  icon?: ReactNode;
  hint?: string;
}
export function KpiCard({ label, value, delta, trend = "up", icon, hint }: KpiProps) {
  const trendColor = trend === "up" ? "text-[color:var(--success)]" : trend === "down" ? "text-destructive" : "text-muted-foreground";
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-md)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        {icon && <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-primary">{icon}</span>}
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight tabular-nums">{value}</p>
      <div className="mt-1.5 flex items-center justify-between gap-2">
        {delta && <span className={cn("text-xs font-semibold tabular-nums", trendColor)}>{delta}</span>}
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
    </div>
  );
}

export function StatusPill({ status }: { status: string }) {
  const s = status.toLowerCase();
  const cls =
    s.includes("critical") || s.includes("high") ? "bg-destructive/10 text-destructive border-destructive/20" :
    s.includes("elevated") || s.includes("warning") || s.includes("pending") || s.includes("flag") ? "bg-[color:var(--warning)]/15 text-[color:var(--warning-foreground)] border-[color:var(--warning)]/30" :
    s.includes("moderate") || s.includes("info") || s.includes("in lab") || s.includes("streaming") || s.includes("drawn") ? "bg-[color:var(--info)]/10 text-[color:var(--info)] border-[color:var(--info)]/20" :
    "bg-[color:var(--success)]/10 text-[color:var(--success)] border-[color:var(--success)]/20";
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold", cls)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
