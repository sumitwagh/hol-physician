import { Menu, Search, Bell, LogOut, Settings as SettingsIcon, User, HelpCircle, Sparkles, Keyboard } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";
import { NOTIFICATIONS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function AppHeader({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    toast.success("Signed out");
    navigate({ to: "/login" });
  };

  const dotColor = {
    critical: "bg-[color:var(--destructive)]",
    warning: "bg-[color:var(--warning)]",
    info: "bg-[color:var(--info)]",
    success: "bg-[color:var(--success)]",
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-card/80 px-3 backdrop-blur-md sm:px-5">
      <div className="flex items-center gap-5 sm:gap-6">
        <Button variant="ghost" size="icon" onClick={onToggleSidebar} aria-label="Toggle sidebar" className="shrink-0">
          <Menu className="h-5 w-5" />
        </Button>

        <div className="relative hidden flex-1 max-w-md md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search patients, labs, messages…"
            className="h-10 pl-9 pr-16 bg-muted/50 border-transparent focus-visible:bg-card"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">⌘K</kbd>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => toast.info("HOL AI assistant", { description: "Ask anything about your panel, labs, or protocols." })}
          className="hidden lg:inline-flex gap-1.5 border-[color:var(--accent-brand)]/40 text-primary"
        >
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--accent-brand)]" />
          Ask HOL AI
        </Button>
      </div>

      <div className="flex items-center gap-5 sm:gap-6">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative shrink-0" aria-label="Notifications">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[color:var(--destructive)] ring-2 ring-card" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[360px] p-0">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div>
                <p className="text-sm font-semibold">Notifications</p>
                <p className="text-xs text-muted-foreground">{NOTIFICATIONS.length} unread</p>
              </div>
              <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => toast.success("All notifications marked as read")}>Mark all read</Button>
            </div>
            <ul className="max-h-[380px] overflow-y-auto">
              {NOTIFICATIONS.map((n) => (
                <li key={n.id} className="flex gap-3 border-b border-border/60 px-4 py-3 last:border-0 hover:bg-muted/50">
                  <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", dotColor[n.type])} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{n.body}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2.5 rounded-full p-1 pr-3 transition-colors hover:bg-muted">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full gradient-brand text-sm font-bold text-white shadow-sm">
                {user.avatar}
              </span>
              <div className="hidden text-left leading-tight sm:block">
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-[11px] text-muted-foreground capitalize">{user.role} · {user.practice.split(" ")[0]}</p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <div className="px-2 py-2.5">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">{user.title}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-[10px] uppercase tracking-wider text-muted-foreground">Account</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => navigate({ to: "/app/settings" })}>
              <User className="mr-2 h-4 w-4" />Profile
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => navigate({ to: "/app/settings" })}>
              <SettingsIcon className="mr-2 h-4 w-4" />Settings
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => toast.info("Keyboard shortcuts", { description: "⌘K search · ⌘N new note · ⌘/ AI assistant" })}>
              <Keyboard className="mr-2 h-4 w-4" />Keyboard shortcuts
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => {
              toast.success("Support request opened", { description: "Our team will reply within 1 business hour." });
              window.open("mailto:support@hol-health.com?subject=HOL%20Support", "_blank");
            }}>
              <HelpCircle className="mr-2 h-4 w-4" />Help & Support
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={handleLogout} className="text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
