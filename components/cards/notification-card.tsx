import { Bell } from "lucide-react";
import type { Notification } from "@/types";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function NotificationCard({ notification }: { notification: Notification }) {
  return (
    <GlassCard className="flex gap-3 p-4">
      <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-md bg-primary/12 text-primary">
        <Bell className="h-4 w-4" />
      </span>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold">{notification.title}</h3>
          {notification.unread ? <Badge variant="secondary">New</Badge> : null}
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{notification.body}</p>
      </div>
    </GlassCard>
  );
}
