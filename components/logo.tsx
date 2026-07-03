import Link from "next/link";
import { Plane } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold" aria-label="TripPilot AI home">
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Plane className="h-5 w-5" />
      </span>
      <span>TripPilot AI</span>
    </Link>
  );
}
