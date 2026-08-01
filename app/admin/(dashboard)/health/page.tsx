"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HealthEvent {
  _id: string;
  check: string;
  status: "healthy" | "degraded" | "failed";
  message?: string;
  checkedAt: string;
}

async function fetchHealth() {
  const response = await fetch("/api/admin/health");
  if (!response.ok) throw new Error("Failed to run health checks");
  return response.json() as Promise<{ recent: HealthEvent[] }>;
}

export default function AdminHealthPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, isFetching, isError } = useQuery({
    queryKey: ["admin-health"],
    queryFn: fetchHealth,
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Site Health</h1>
        <Button
          onClick={() => queryClient.invalidateQueries({ queryKey: ["admin-health"] })}
          disabled={isFetching}
        >
          {isFetching ? "Checking…" : "Run checks"}
        </Button>
      </div>

      {isLoading && <p className="text-sm text-slate">Loading…</p>}
      {isError && <p className="text-sm text-danger">Failed to load health events.</p>}

      {data?.recent && (
        <ol className="divide-y divide-rule border-t border-rule">
          {data.recent.map((event) => (
            <li key={event._id} className="flex items-center justify-between gap-4 py-3 font-mono text-sm">
              <span className="text-slate">
                {new Date(event.checkedAt).toLocaleTimeString()}
              </span>
              <span className="flex-1 px-4">{event.check}</span>
              <span
                className={cn(
                  "uppercase tracking-widest",
                  event.status === "healthy" && "text-success",
                  event.status === "degraded" && "text-warning",
                  event.status === "failed" && "text-danger"
                )}
              >
                {event.status}
                {event.message ? ` · ${event.message}` : ""}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
