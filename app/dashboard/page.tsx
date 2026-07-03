import { ArrowRight, Plane, Plus, Search, Sparkles } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ProgressBar } from "@/components/ui/progress-bar";
import { NotificationCard } from "@/components/cards/notification-card";
import { StatCard } from "@/components/cards/stat-card";
import { TripCard } from "@/components/cards/trip-card";
import { WeatherCard } from "@/components/cards/weather-card";
import { notifications, stats, trips, user } from "@/data/mock-data";

export default function DashboardPage() {
  return (
    <AppPage title={`Welcome back, ${user.name}`} body="Your trips, recommendations, weather, budgets, and quick actions are ready.">
      <div className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <GlassCard className="p-6">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm font-semibold text-primary">Personalized recommendation</p>
              <h2 className="mt-2 text-2xl font-semibold">Kyoto in spring fits your saved style.</h2>
              <p className="mt-2 text-muted-foreground">TripPilot found a balanced route with temples, food alleys, gardens, and low transit time.</p>
            </div>
            <Button>
              Generate plan <Sparkles className="h-4 w-4" />
            </Button>
          </div>
        </GlassCard>
        <WeatherCard />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_360px]">
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Upcoming trips</h2>
            <Button variant="ghost">View all</Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </section>
        <aside className="grid gap-4">
          <GlassCard className="p-5">
            <h2 className="font-semibold">Budget summary</h2>
            <ProgressBar className="mt-4" value={68} />
            <p className="mt-2 text-sm text-muted-foreground">$1,240 of $1,820 planned</p>
          </GlassCard>
          <GlassCard className="p-5">
            <h2 className="font-semibold">Quick actions</h2>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[Plus, Search, Plane].map((Icon, index) => (
                <Button key={index} variant="outline" size="icon" aria-label="Quick action">
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-5">
            <h2 className="font-semibold">Recent searches</h2>
            <div className="mt-4 grid gap-2">
              {["Bali family trip", "Best food in Kyoto", "Zermatt hotels"].map((item) => (
                <span key={item} className="flex items-center justify-between rounded-md bg-muted/60 px-3 py-2 text-sm">
                  {item} <ArrowRight className="h-4 w-4" />
                </span>
              ))}
            </div>
          </GlassCard>
        </aside>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {notifications.map((notification) => (
          <NotificationCard key={notification.id} notification={notification} />
        ))}
      </div>
      <div className="mt-4">
        <Input placeholder="Search all dashboard content..." />
      </div>
    </AppPage>
  );
}
