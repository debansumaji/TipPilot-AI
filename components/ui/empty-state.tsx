import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";

export function EmptyState({
  icon: Icon,
  title,
  body,
  action
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  action?: string;
}) {
  return (
    <GlassCard className="flex flex-col items-center justify-center gap-3 p-8 text-center">
      <Icon className="h-9 w-9 text-primary" aria-hidden="true" />
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">{body}</p>
      </div>
      {action ? <Button variant="outline">{action}</Button> : null}
    </GlassCard>
  );
}
