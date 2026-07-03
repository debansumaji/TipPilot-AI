"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <EmptyState icon={AlertTriangle} title="Something went off route" body="The page hit an error state. Try reloading the current view." />
        <div className="mt-4 text-center">
          <Button onClick={reset}>Try again</Button>
        </div>
      </div>
    </main>
  );
}
