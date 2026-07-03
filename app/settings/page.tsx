import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Globe, Lock, Moon, Shield, Trash2, WalletCards } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SettingsPage() {
  return (
    <AppPage title="Settings" body="Theme, language, currency, notifications, privacy, password, and delete-account UI.">
      <div className="grid gap-4 xl:grid-cols-2">
        <SettingCard icon={Moon} title="Theme"><ThemeToggle /></SettingCard>
        <SettingCard icon={Globe} title="Language"><Input defaultValue="English" /></SettingCard>
        <SettingCard icon={WalletCards} title="Currency"><Input defaultValue="USD" /></SettingCard>
        <SettingCard icon={Shield} title="Notification preferences">
          {["Trip alerts", "Weather alerts", "Promotional offers", "Activity feed"].map((item) => (
            <label key={item} className="flex items-center justify-between gap-3 text-sm">
              {item}<input type="checkbox" defaultChecked className="rounded text-primary focus:ring-primary" />
            </label>
          ))}
        </SettingCard>
        <SettingCard icon={Lock} title="Password change">
          <Input type="password" placeholder="Current password" />
          <Input type="password" placeholder="New password" />
          <Button>Update password</Button>
        </SettingCard>
        <SettingCard icon={Trash2} title="Delete account">
          <p className="text-sm text-muted-foreground">This mock UI shows the destructive account action without wiring real deletion.</p>
          <Button variant="destructive">Delete account</Button>
        </SettingCard>
      </div>
    </AppPage>
  );
}

function SettingCard({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return (
    <GlassCard className="grid gap-4 p-5">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-primary" />
        <h2 className="font-semibold">{title}</h2>
      </div>
      {children}
    </GlassCard>
  );
}
