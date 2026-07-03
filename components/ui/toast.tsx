import { CheckCircle2 } from "lucide-react";
import { GlassCard } from "@/components/ui/card";

export function ToastPreview() {
  return (
    <GlassCard className="fixed bottom-24 right-4 z-40 hidden max-w-sm items-start gap-3 p-4 shadow-glow md:flex">
      <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" />
      <div>
        <p className="text-sm font-semibold">TripPilot AI is ready</p>
        <p className="mt-1 text-xs text-muted-foreground">Mock data, routing, and theme systems loaded.</p>
      </div>
    </GlassCard>
  );
}
