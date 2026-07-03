import { Bed, Cross, MapPin, Navigation, Utensils } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";

const layers = [
  { label: "Hotels", icon: Bed },
  { label: "Restaurants", icon: Utensils },
  { label: "Hospitals", icon: Cross },
  { label: "Attractions", icon: MapPin }
];

export default function MapsPage() {
  return (
    <AppPage title="Interactive Maps" body="A polished placeholder for Google Maps integration, with place markers, nearby essentials, route preview, distance, and travel time.">
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <GlassCard className="relative min-h-[520px] overflow-hidden p-5">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,184,166,0.12)_1px,transparent_1px),linear-gradient(rgba(20,184,166,0.12)_1px,transparent_1px)] bg-[size:42px_42px]" />
          <div className="relative z-10 flex flex-wrap gap-2">
            {layers.map((layer) => {
              const Icon = layer.icon;
              return (
                <Badge key={layer.label} variant="outline">
                  <Icon className="mr-1 h-3.5 w-3.5" />
                  {layer.label}
                </Badge>
              );
            })}
          </div>
          {[18, 35, 54, 72].map((left, index) => (
            <span key={left} className="absolute rounded-full bg-primary p-2 text-primary-foreground shadow-glow" style={{ left: `${left}%`, top: `${22 + index * 13}%` }}>
              <MapPin className="h-4 w-4" />
            </span>
          ))}
          <div className="absolute bottom-5 left-5 right-5 z-10 rounded-lg bg-background/85 p-4 backdrop-blur-xl">
            <p className="font-semibold">Route preview: Hotel to Fushimi Inari</p>
            <p className="mt-1 text-sm text-muted-foreground">8.4 km · 28 min by train · 14 min walk total</p>
            <ProgressBar className="mt-3" value={58} />
          </div>
        </GlassCard>
        <div className="grid gap-4">
          {["Sakura Ryokan · 0.6 km", "Nishiki Market · 1.1 km", "Emergency Clinic · 1.8 km", "Kiyomizu-dera · 3.4 km"].map((item) => (
            <GlassCard key={item} className="flex items-center gap-3 p-4">
              <Navigation className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">{item}</span>
            </GlassCard>
          ))}
        </div>
      </div>
    </AppPage>
  );
}
