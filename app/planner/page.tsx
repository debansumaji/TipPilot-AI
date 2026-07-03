import type { LucideIcon } from "lucide-react";
import { CalendarDays, Car, Check, MapPin, Sparkles } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/tag";
import { itinerary } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";

const interests = ["Food", "History", "Beaches", "Nature", "Shopping", "Wellness"];
const tips = ["Book temple visits early", "Carry a refillable bottle", "Keep cash for local markets"];

export default function PlannerPage() {
  return (
    <AppPage title="AI Trip Planner" body="Tune the trip constraints and preview a generated day-wise itinerary with hotels, food, tips, and checklist items.">
      <div className="grid gap-4 xl:grid-cols-[420px_1fr]">
        <GlassCard className="p-5">
          <div className="grid gap-4">
            <Input placeholder="Destination search" defaultValue="Kyoto, Japan" />
            <Input placeholder="Current location" defaultValue="Kolkata, India" />
            <label className="grid gap-2 text-sm font-medium">
              Budget slider
              <input type="range" min="500" max="5000" defaultValue="1600" className="accent-primary" />
            </label>
            <Input type="number" min={1} defaultValue={5} placeholder="Number of days" />
            <div>
              <p className="mb-2 text-sm font-medium">Travel style</p>
              <div className="flex flex-wrap gap-2">
                {["Balanced", "Luxury", "Backpacker", "Family"].map((item) => (
                  <Badge key={item} variant={item === "Balanced" ? "default" : "outline"}>
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Interests</p>
              <div className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
            <Input placeholder="Transport preference" defaultValue="Train + walking" />
            <Button size="lg">
              <Sparkles className="h-4 w-4" />
              Generate trip
            </Button>
          </div>
        </GlassCard>
        <div className="grid gap-4">
          {itinerary.map((day) => (
            <GlassCard key={day.day} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <Badge>Day {day.day}</Badge>
                  <h2 className="mt-2 text-xl font-semibold">{day.title}</h2>
                </div>
                <span className="font-semibold">{formatCurrency(day.budget)}</span>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                <PlanSlot icon={CalendarDays} title="Morning" body={day.morning} />
                <PlanSlot icon={MapPin} title="Afternoon" body={day.afternoon} />
                <PlanSlot icon={Car} title="Evening" body={day.evening} />
              </div>
            </GlassCard>
          ))}
          <div className="grid gap-4 md:grid-cols-3">
            {["Hotels: Sakura Ryokan, Node Hotel", "Restaurants: Nishiki bites, Gion ramen", "Attractions: Fushimi Inari, Arashiyama"].map((item) => (
              <GlassCard key={item} className="p-4 text-sm text-muted-foreground">{item}</GlassCard>
            ))}
          </div>
          <GlassCard className="p-5">
            <h2 className="font-semibold">Travel tips and packing checklist</h2>
            <div className="mt-4 grid gap-2 md:grid-cols-3">
              {tips.concat(["Passport", "Power adapter", "Comfort shoes"]).map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-primary" /> {item}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </AppPage>
  );
}

function PlanSlot({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/45 p-4">
      <Icon className="h-5 w-5 text-primary" />
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
