import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { PageTransition } from "@/components/page-transition";

export function AppPage({
  title,
  body,
  children
}: {
  title: string;
  body?: string;
  children: ReactNode;
}) {
  return (
    <AppShell>
      <PageTransition>
        <div className="mb-6">
          <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
          {body ? <p className="mt-2 max-w-3xl text-muted-foreground">{body}</p> : null}
        </div>
        {children}
      </PageTransition>
    </AppShell>
  );
}
