import { CloudSun, Droplets, Wind } from "lucide-react";
import { GlassCard } from "@/components/ui/card";

export function WeatherCard() {
  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Kyoto weather</p>
          <p className="mt-2 text-3xl font-semibold">22°C</p>
          <p className="text-sm text-muted-foreground">Partly cloudy</p>
        </div>
        <CloudSun className="h-12 w-12 text-secondary" />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Wind className="h-4 w-4" /> 12 km/h
        </span>
        <span className="flex items-center gap-2 text-muted-foreground">
          <Droplets className="h-4 w-4" /> 64%
        </span>
      </div>
    </GlassCard>
  );
}
