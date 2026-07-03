"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Bell, ChevronRight, Command, Search, UserCircle } from "lucide-react";
import { appNav, notifications, user } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandPalette } from "@/components/command-palette";
import { useCommandPalette } from "@/hooks/use-command-palette";
import { NotificationCard } from "@/components/cards/notification-card";
import { ToastPreview } from "@/components/ui/toast";
import { useState } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const command = useCommandPalette();
  const current = appNav.find((item) => pathname.startsWith(item.href));
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-border/70 bg-background/78 px-4 py-5 backdrop-blur-xl lg:block">
        <Logo />
        <nav className="mt-8 grid gap-1" aria-label="Dashboard navigation">
          {appNav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
                  active && "bg-primary/12 text-primary"
                )}
              >
                {Icon ? <Icon className="h-4 w-4" /> : null}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-border/70 bg-background/78 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <div className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
              <Link href="/dashboard">App</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="font-medium text-foreground">{current?.label ?? "TripPilot"}</span>
            </div>
            <div className="relative ml-0 flex-1 md:ml-auto md:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search trips, cities, notes..." />
            </div>
            <Button aria-label="Open command palette" size="icon" variant="ghost" onClick={() => command.setOpen(true)}>
              <Command className="h-4 w-4" />
            </Button>
            <ThemeToggle />
            <Button aria-label="Notifications" size="icon" variant="ghost" className="relative" onClick={() => setNotificationsOpen((value) => !value)}>
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-secondary" />
            </Button>
            {notificationsOpen ? (
              <div className="absolute right-4 top-16 z-40 grid w-[min(92vw,420px)] gap-3 rounded-lg border border-border bg-background/95 p-3 shadow-glow backdrop-blur-xl">
                <div className="flex items-center justify-between px-1">
                  <h2 className="font-semibold">Notifications</h2>
                  <span className="text-xs text-muted-foreground">3 updates</span>
                </div>
                {notifications.map((notification) => (
                  <NotificationCard key={notification.id} notification={notification} />
                ))}
              </div>
            ) : null}
            <div className="hidden items-center gap-2 rounded-full border border-border px-2 py-1 sm:flex">
              <UserCircle className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">{user.name}</span>
            </div>
          </div>
        </header>
        <main className="min-h-[calc(100vh-4rem)] p-4 pb-24 sm:p-6 lg:pb-8">{children}</main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border/70 bg-background/90 px-2 py-2 backdrop-blur-xl lg:hidden">
        {appNav.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn("flex flex-col items-center gap-1 rounded-md p-2 text-[11px] text-muted-foreground", active && "bg-primary/12 text-primary")}>
              {Icon ? <Icon className="h-4 w-4" /> : null}
              {item.label.split(" ")[0]}
            </Link>
          );
        })}
      </nav>
      <CommandPalette open={command.open} onClose={() => command.setOpen(false)} />
      <ToastPreview />
      <div className="hidden">
        {notifications.map((notification) => (
          <span key={notification.id}>{notification.title}</span>
        ))}
      </div>
    </div>
  );
}
