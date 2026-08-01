"use client";

import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

interface HealthCheckResult {
  check: string;
  status: "healthy" | "degraded" | "failed";
  message?: string;
}

async function fetchHealth(): Promise<{ results: HealthCheckResult[] | null }> {
  const response = await fetch("/api/admin/health");
  if (!response.ok) throw new Error("Failed to load health status");
  return response.json();
}

const LABELS: Record<string, string> = {
  database: "Database",
  smtp: "SMTP",
  "active-cv": "Active CV",
};

export function StatusStrip() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin-health-strip"],
    queryFn: fetchHealth,
    refetchInterval: 60_000,
  });

  if (isLoading || !data?.results) {
    return (
      <div className="border-b border-[rgba(242,239,231,0.14)] bg-ink px-6 py-2 font-mono text-xs uppercase tracking-widest text-[#9aa3a6]">
        Checking site health…
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1 border-b border-[rgba(242,239,231,0.14)] bg-ink px-6 py-2 font-mono text-xs uppercase tracking-widest text-[#9aa3a6]">
      {data.results.map((result) => (
        <span key={result.check} className="flex items-center gap-2">
          <span
            aria-hidden
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              result.status === "healthy" && "bg-audit-green",
              result.status === "degraded" && "bg-warning",
              result.status === "failed" && "bg-danger"
            )}
          />
          {LABELS[result.check] ?? result.check}: {result.status}
        </span>
      ))}
    </div>
  );
}
