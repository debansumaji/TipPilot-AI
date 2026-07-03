"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { marketingNav } from "@/data/mock-data";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/78 backdrop-blur-xl">
      <div className="page-shell flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex" aria-label="Main navigation">
          {marketingNav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Launch app</Link>
          </Button>
        </div>
        <Button className="md:hidden" aria-label="Open menu" size="icon" variant="ghost" onClick={() => setOpen(true)}>
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-background/95 p-4 backdrop-blur-xl md:hidden">
          <div className="flex items-center justify-between">
            <Logo />
            <Button aria-label="Close menu" size="icon" variant="ghost" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <nav className="mt-8 grid gap-3 text-lg font-semibold">
            {marketingNav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)}>
              Login
            </Link>
            <Button asChild className="mt-3">
              <Link href="/dashboard" onClick={() => setOpen(false)}>
                Launch app
              </Link>
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
