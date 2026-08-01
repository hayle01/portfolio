"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// Shared expandable-ledger-row pattern used across profile capabilities,
// the current-role section, and experience details. Toggled by click or
// Enter/Space on the row's button — never hover-only, so it stays usable
// with keyboard and touch (CLAUDE.md §8.3 / §13).
export function ExpandableRow({
  index,
  title,
  summary,
  children,
  defaultOpen = false,
}: {
  index?: string;
  title: string;
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className="border-b border-rule py-6 first:border-t">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <span className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
          {index && (
            <span className="font-mono text-sm text-slate">{index}</span>
          )}
          <span className="text-lg font-medium">{title}</span>
          <span className="text-sm text-slate">{summary}</span>
        </span>
        <ChevronDown
          aria-hidden
          className={cn("mt-1 h-4 w-4 shrink-0 transition-transform", open && "rotate-180")}
        />
      </button>
      <div id={panelId} hidden={!open} className="mt-4 pl-0 sm:pl-[3.25rem]">
        {children}
      </div>
    </div>
  );
}
