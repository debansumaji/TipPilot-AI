import { LoadingIndicator } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <LoadingIndicator label="Preparing TripPilot AI" />
    </div>
  );
}
