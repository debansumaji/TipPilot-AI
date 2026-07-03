import type { LucideIcon } from "lucide-react";
import { Check, CloudSun, Hotel, NotebookPen, Utensils, Wallet } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { GlassCard } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { itinerary, trips } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function TripDetailsPage() {
  const trip = trips[0];

  return (
    <AppPage title={trip.title} body="Detailed timeline, hotels, restaurants, weather, notes, packing checklist, and budget breakdown.">
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <div className="grid gap-4">
          {itinerary.map((day) => (
            <GlassCard key={day.day} className="p-5">
              <p className="text-sm font-semibold text-primary">Day {day.day}</p>
              <h2 className="mt-2 text-xl font-semibold">{day.title}</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {[day.morning, day.afternoon, day.evening].map((item) => (
                  <p key={item} className="rounded-md border border-border p-3 text-sm text-muted-foreground">{item}</p>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
        <aside className="grid gap-4">
          {([
            [Hotel, "Hotel", "Sakura Ryokan · breakfast included"],
            [Utensils, "Restaurants", "Nishiki bites · Gion ramen"],
            [CloudSun, "Weather", "22°C · partly cloudy"],
            [NotebookPen, "Notes", "Reserve rail seats on day 2"]
          ] as [LucideIcon, string, string][]).map(([Icon, title, body]) => (
            <GlassCard key={String(title)} className="p-4">
              <Icon className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{body}</p>
            </GlassCard>
          ))}
          <GlassCard className="p-4">
            <h3 className="font-semibold">Packing checklist</h3>
            <div className="mt-3 grid gap-2">
              {["Passport", "Adapter", "Rain shell"].map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm text-muted-foreground"><Check className="h-4 w-4 text-primary" /> {item}</span>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <Wallet className="h-5 w-5 text-primary" />
            <h3 className="mt-3 font-semibold">Budget breakdown</h3>
            <ProgressBar className="mt-3" value={64} />
            <p className="mt-2 text-sm text-muted-foreground">{formatCurrency(1240)} planned so far</p>
          </GlassCard>
        </aside>
      </div>
    </AppPage>
  );
}
