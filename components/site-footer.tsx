import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-muted/30">
      <div className="page-shell grid gap-8 py-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Premium AI travel planning for destination discovery, itineraries, budgets, maps, and trip management.
          </p>
        </div>
        <div className="grid gap-2 text-sm">
          <h3 className="font-semibold">Product</h3>
          <Link href="/planner">Planner</Link>
          <Link href="/explore">Explore</Link>
          <Link href="/chat">AI Chat</Link>
        </div>
        <div className="grid gap-2 text-sm">
          <h3 className="font-semibold">Account</h3>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
          <Link href="/settings">Settings</Link>
        </div>
      </div>
    </footer>
  );
}
