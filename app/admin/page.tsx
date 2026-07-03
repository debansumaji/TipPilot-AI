import { BarChart3, Bot, DollarSign, FileText, MapPinned, Users } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { StatCard } from "@/components/cards/stat-card";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { trips, user } from "@/data/mock-data";

const adminStats = [
  { label: "Users", value: "12.8k", icon: Users },
  { label: "Trips", value: "48.2k", icon: MapPinned },
  { label: "AI usage", value: "1.2M", icon: Bot },
  { label: "Revenue", value: "$84k", icon: DollarSign }
];

export default function AdminPage() {
  return (
    <AppPage title="Admin Dashboard" body="Analytics cards, user and trip tables, AI usage metrics, revenue summaries, reports, and destination management UI.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((item) => <StatCard key={item.label} {...item} />)}
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <GlassCard className="p-5">
          <h2 className="flex items-center gap-2 font-semibold"><BarChart3 className="h-5 w-5 text-primary" /> AI usage metrics</h2>
          <ProgressBar className="mt-5" value={82} />
          <p className="mt-2 text-sm text-muted-foreground">82% of monthly mock quota used.</p>
        </GlassCard>
        <GlassCard className="p-5">
          <h2 className="flex items-center gap-2 font-semibold"><FileText className="h-5 w-5 text-primary" /> Reports</h2>
          <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
            <p>Weekly growth report · Ready</p>
            <p>Destination quality report · Draft</p>
            <p>Revenue snapshot · Ready</p>
          </div>
        </GlassCard>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <TableCard title="User table" rows={[[user.name, user.email, "Active"], ["Maya", "maya@example.com", "Trial"], ["Arjun", "arjun@example.com", "Pro"]]} />
        <TableCard title="Trip table" rows={trips.map((trip) => [trip.title, trip.destination, trip.status])} />
      </div>
      <GlassCard className="mt-4 p-5">
        <h2 className="font-semibold">Destination management</h2>
        <p className="mt-2 text-sm text-muted-foreground">Create, review, feature, and archive destination records from this mock management surface.</p>
        <Button className="mt-4">Add destination</Button>
      </GlassCard>
    </AppPage>
  );
}

function TableCard({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <GlassCard className="overflow-hidden p-5">
      <h2 className="mb-4 font-semibold">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("-")} className="border-t border-border">
                {row.map((cell) => <td key={cell} className="py-3 pr-4 text-muted-foreground">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}
