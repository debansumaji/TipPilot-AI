"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { appNav } from "@/data/mock-data";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} title="Command palette">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input className="pl-9" placeholder="Jump to a page..." autoFocus />
      </div>
      <div className="mt-4 grid gap-1">
        {appNav.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} onClick={onClose} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
              {Icon ? <Icon className="h-4 w-4 text-primary" /> : null}
              {item.label}
            </Link>
          );
        })}
      </div>
    </Modal>
  );
}
