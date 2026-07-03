import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center p-4 premium-gradient">
      <div className="w-full max-w-xl">
        <EmptyState icon={Compass} title="404: route not found" body="This path is not part of the current TripPilot AI map." />
        <div className="mt-4 text-center">
          <Button asChild>
            <Link href="/">Go home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
