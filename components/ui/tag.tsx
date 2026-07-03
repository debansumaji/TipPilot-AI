import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("rounded-full border border-border px-3 py-1 text-xs text-muted-foreground", className)}>{children}</span>;
}
