import Link from "next/link";
import { Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function AuthCard({
  title,
  subtitle,
  mode
}: {
  title: string;
  subtitle: string;
  mode: "login" | "register" | "forgot" | "otp" | "reset";
}) {
  const showName = mode === "register";
  const showEmail = mode !== "otp" && mode !== "reset";
  const showPassword = mode === "login" || mode === "register" || mode === "reset";

  return (
    <main className="flex min-h-screen items-center justify-center p-4 premium-gradient">
      <GlassCard className="w-full max-w-md p-6">
        <Link href="/" className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-primary text-primary-foreground" aria-label="TripPilot AI home">
          <Plane className="h-6 w-6" />
        </Link>
        <div className="mt-6 text-center">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <form className="mt-6 grid gap-4">
          {showName ? <Input placeholder="Full name" autoComplete="name" /> : null}
          {showEmail ? <Input placeholder="Email address" type="email" autoComplete="email" /> : null}
          {mode === "otp" ? <Input placeholder="6 digit code" inputMode="numeric" maxLength={6} /> : null}
          {showPassword ? <Input placeholder={mode === "reset" ? "New password" : "Password"} type="password" autoComplete="current-password" /> : null}
          {mode === "reset" ? <Input placeholder="Confirm password" type="password" /> : null}
          <Button type="button" size="lg">
            {mode === "login" ? "Login" : mode === "register" ? "Create account" : mode === "forgot" ? "Send OTP" : mode === "otp" ? "Verify code" : "Reset password"}
          </Button>
        </form>
        <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          {mode !== "login" ? <Link href="/login">Back to login</Link> : <Link href="/forgot-password">Forgot password?</Link>}
          {mode !== "register" ? <Link href="/register">Create account</Link> : null}
          {mode === "forgot" ? <Link href="/otp-verification">Enter OTP</Link> : null}
        </div>
      </GlassCard>
    </main>
  );
}
