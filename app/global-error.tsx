"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center p-4">
          <div className="max-w-md text-center">
            <AlertTriangle className="mx-auto h-10 w-10 text-destructive" />
            <h1 className="mt-4 text-2xl font-semibold">500: application error</h1>
            <p className="mt-2 text-muted-foreground">TripPilot AI hit an unexpected error state.</p>
            <Button className="mt-5" onClick={reset}>Try again</Button>
          </div>
        </main>
      </body>
    </html>
  );
}
