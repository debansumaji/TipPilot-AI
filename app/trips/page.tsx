import { Grid2X2, List, Search, Share2, Star, Trash2 } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { TripCard } from "@/components/cards/trip-card";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trips } from "@/data/mock-data";

export default function TripsPage() {
  return (
    <AppPage title="Saved Trips" body="Search, sort, toggle layout, favorite, delete, and share saved travel plans.">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search saved trips..." />
        </div>
        <Button variant="outline">Sort by date</Button>
        <Button size="icon" variant="outline" aria-label="Grid view"><Grid2X2 className="h-4 w-4" /></Button>
        <Button size="icon" variant="outline" aria-label="List view"><List className="h-4 w-4" /></Button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {trips.map((trip) => (
          <div key={trip.id} className="grid gap-2">
            <TripCard trip={trip} />
            <GlassCard className="flex justify-end gap-1 p-2">
              <Button size="icon" variant="ghost" aria-label="Favorite"><Star className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" aria-label="Share"><Share2 className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" aria-label="Delete"><Trash2 className="h-4 w-4" /></Button>
            </GlassCard>
          </div>
        ))}
      </div>
    </AppPage>
  );
}
