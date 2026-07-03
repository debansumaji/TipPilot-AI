import { Search, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AISearchBar() {
  return (
    <form className="glass mx-auto flex w-full max-w-3xl flex-col gap-3 rounded-lg p-2 sm:flex-row" aria-label="AI trip search">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="h-12 border-0 bg-transparent pl-9 shadow-none focus:ring-0" placeholder="Plan 5 days in Japan under $1,500..." />
      </div>
      <Button size="lg" className="shrink-0">
        <Sparkles className="h-4 w-4" />
        Ask AI
      </Button>
    </form>
  );
}
