import Image from "next/image";
import { Award, Edit3, MapPin } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { DestinationCard } from "@/components/cards/destination-card";
import { StatCard } from "@/components/cards/stat-card";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { destinations, stats, user } from "@/data/mock-data";

export default function ProfilePage() {
  return (
    <AppPage title="Profile" body="User identity, travel statistics, badges, saved destinations, recent activity, and edit profile entry point.">
      <GlassCard className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
        <Image src={user.avatar} alt={user.name} width={88} height={88} className="rounded-full" />
        <div className="flex-1">
          <h2 className="text-2xl font-semibold">{user.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{user.email}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4" /> Home airport: {user.homeAirport}</p>
        </div>
        <Button><Edit3 className="h-4 w-4" /> Edit profile</Button>
      </GlassCard>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => <StatCard key={item.label} {...item} />)}
      </div>
      <GlassCard className="mt-4 p-5">
        <h2 className="font-semibold">Achievement badges</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Urban Explorer", "Budget Master", "Food Route Pro", "Weekend Pilot"].map((item) => (
            <Badge key={item}><Award className="mr-1 h-3.5 w-3.5" /> {item}</Badge>
          ))}
        </div>
      </GlassCard>
      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {destinations.map((destination) => <DestinationCard key={destination.id} destination={destination} />)}
      </div>
      <GlassCard className="mt-4 p-5">
        <h2 className="font-semibold">Recent activity</h2>
        <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
          <p>Saved Kyoto food market.</p>
          <p>Updated Bali budget summary.</p>
          <p>Asked AI for winter packing tips.</p>
        </div>
      </GlassCard>
    </AppPage>
  );
}
