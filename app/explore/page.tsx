import { Search } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { DestinationCard } from "@/components/cards/destination-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { destinations } from "@/data/mock-data";

const filters = ["Trending", "Nearby", "Hidden Gems", "Beaches", "Mountains", "Historical", "Food Spots", "Shopping"];

export default function ExplorePage() {
  return (
    <AppPage title="Explore" body="Search and filter destinations across categories with realistic image cards and quick actions.">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-9" placeholder="Search destinations, attractions, food spots..." />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {filters.map((filter, index) => (
          <Badge key={filter} variant={index === 0 ? "default" : "outline"}>
            {filter}
          </Badge>
        ))}
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {destinations.concat(destinations).map((destination, index) => (
          <DestinationCard key={`${destination.id}-${index}`} destination={destination} />
        ))}
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
    </AppPage>
  );
}
