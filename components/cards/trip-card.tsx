import Image from "next/image";
import { CalendarDays, MapPin } from "lucide-react";
import type { Trip } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function TripCard({ trip }: { trip: Trip }) {
  return (
    <GlassCard className="overflow-hidden">
      <div className="relative aspect-[16/10]">
        <Image src={trip.image} alt={trip.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
        <Badge className="absolute left-3 top-3">{trip.status}</Badge>
      </div>
      <div className="grid gap-3 p-4">
        <div>
          <h3 className="font-semibold">{trip.title}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {trip.destination}
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />
            {trip.dates}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">{formatCurrency(trip.budget)}</span>
          <Button variant="outline">Open</Button>
        </div>
      </div>
    </GlassCard>
  );
}
