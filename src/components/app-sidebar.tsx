import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, Users, MessageSquare, Sparkles, BarChart3, Settings,
  FileText, ChevronLeft, ClipboardCheck, Bell, HeartHandshake, BookOpen, UserCircle,
  Database, DollarSign, ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { cn } from "@/lib/utils";

interface NavItem { to: string; label: string; icon: typeof Users; badge?: string }

const NAV: { group: string; items: NavItem[] }[] = [
  { group: "Workspace", items: [
    { to: "/app", label: "Dashboard", icon: LayoutDashboard },
    { to: "/app/patients", label: "Patients", icon: Users, badge: "84" },
    { to: "/app/ai-review", label: "AI Review Queue", icon: ClipboardCheck, badge: "6" },
    { to: "/app/ai-reports", label: "Reports", icon: FileText },
    { to: "/app/copilot", label: "AI Copilot", icon: Sparkles },
  ]},
  { group: "Care", items: [
    { to: "/app/alerts", label: "Alerts", icon: Bell, badge: "3" },
    { to: "/app/coach", label: "Coach Collaboration", icon: HeartHandshake },
    { to: "/app/messages", label: "Messages", icon: MessageSquare, badge: "3" },
    { to: "/app/protocols", label: "Protocols", icon: BookOpen },
  ]},
  { group: "Operations", items: [
    { to: "/app/data-sources", label: "Data Sources", icon: Database },
    { to: "/app/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/app/usage", label: "Usage & Cost", icon: DollarSign },
    { to: "/app/audit", label: "Audit & Compliance", icon: ShieldCheck },
    { to: "/app/notifications", label: "Notifications", icon: Bell },
  ]},
  { group: "Account", items: [
    { to: "/app/settings", label: "Settings", icon: Settings },
    { to: "/app/profile", label: "Profile", icon: UserCircle },
  ]},
];

export function AppSidebar({ collapsed, onClose }: { collapsed: boolean; onClose?: () => void }) {
  const nav = NAV;
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside
      className={cn(
        "flex h-full flex-col bg-sidebar text-sidebar-foreground transition-all duration-300 ease-out",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      <div className={cn("flex h-16 shrink-0 items-center border-b border-sidebar-border px-4", collapsed && "justify-center px-0")}>
        {collapsed ? <BrandLogo size={26} showText={false} light /> : <BrandLogo size={26} light />}
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        {nav.map((group) => (
          <div key={group.group} className="mb-5 px-3">
            {!collapsed && (
              <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/50">
                {group.group}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.to || (item.to !== "/app" && pathname.startsWith(item.to));
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className={cn(
                        "group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-sidebar-accent text-white shadow-sm"
                          : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-white",
                        collapsed && "justify-center"
                      )}
                      title={collapsed ? item.label : undefined}
                    >
                      <Icon className={cn("h-[18px] w-[18px] shrink-0", active && "text-[color:var(--accent-brand)]")} />
                      {!collapsed && (
                        <>
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge && (
                            <span className={cn(
                              "rounded-md px-1.5 py-0.5 text-[10px] font-semibold tabular-nums",
                              active ? "bg-white/15 text-white" : "bg-sidebar-accent text-sidebar-foreground/70"
                            )}>
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className={cn("border-t border-sidebar-border p-3", collapsed && "px-2")}>
        <div className={cn("rounded-lg bg-sidebar-accent/50 p-3", collapsed && "p-2 text-center")}>
          {!collapsed ? (
            <>
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--success)] animate-pulse" />
                All systems operational
              </div>
              <p className="mt-1 text-[11px] text-sidebar-foreground/60">v3.4.2 · HIPAA · SOC 2 Type II</p>
            </>
          ) : (
            <span className="inline-block h-2 w-2 rounded-full bg-[color:var(--success)]" />
          )}
        </div>
      </div>
    </aside>
  );
}

export function SidebarCollapseHandle({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      className="hidden lg:flex absolute top-20 z-30 h-6 w-6 items-center justify-center rounded-full border border-border bg-card shadow-md transition-all hover:bg-accent"
      style={{ left: collapsed ? 60 : 248 }}
    >
      <ChevronLeft className={cn("h-3.5 w-3.5 transition-transform", collapsed && "rotate-180")} />
    </button>
  );
}

// re-export for navigate use
export { useNavigate };
