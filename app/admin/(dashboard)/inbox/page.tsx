"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { InboxMessage } from "@/models/types";

async function fetchInbox(): Promise<{ items: InboxMessage[] }> {
  const response = await fetch("/api/admin/inbox");
  if (!response.ok) throw new Error("Failed to load inbox");
  return response.json();
}

export default function AdminInboxPage() {
  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notes, setNotes] = useState("");

  const { data, isLoading, isError } = useQuery({ queryKey: ["admin-inbox"], queryFn: fetchInbox });

  const patchMutation = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: Partial<InboxMessage> }) => {
      const response = await fetch(`/api/admin/inbox/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!response.ok) throw new Error("Failed to update message");
      return response.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-inbox"] }),
    onError: () => toast.error("Failed to update message"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/inbox/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete");
    },
    onSuccess: () => {
      toast.success("Deleted");
      setSelectedId(null);
      queryClient.invalidateQueries({ queryKey: ["admin-inbox"] });
    },
    onError: () => toast.error("Failed to delete"),
  });

  const retryMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/inbox/${id}/retry`, { method: "POST" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "Retry failed");
      return body;
    },
    onSuccess: (body) => {
      toast[body.delivered ? "success" : "error"](
        body.delivered ? "Notification sent" : `Delivery failed: ${body.error ?? "unknown error"}`
      );
      queryClient.invalidateQueries({ queryKey: ["admin-inbox"] });
    },
  });

  const selected = data?.items.find((item) => item._id === selectedId) ?? null;

  if (isLoading) return <p className="text-sm text-slate">Loading…</p>;
  if (isError) return <p className="text-sm text-danger">Failed to load inbox.</p>;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Inbox</h1>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <ol className="divide-y divide-rule border-t border-rule">
          {data?.items.length === 0 && <p className="py-4 text-sm text-slate">No messages yet.</p>}
          {data?.items.map((item) => (
            <li key={item._id}>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(item._id);
                  setNotes(item.internalNotes ?? "");
                  if (item.status === "unread") {
                    patchMutation.mutate({ id: item._id, patch: { status: "read" } });
                  }
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-2 py-3 text-left text-sm hover:bg-soft-green",
                  selectedId === item._id && "bg-soft-green"
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "font-mono text-xs uppercase tracking-widest",
                      item.status === "unread" ? "font-semibold text-ink" : "text-slate"
                    )}
                  >
                    {item.status}
                  </span>
                  <span>{item.name}</span>
                </span>
                <span className="font-mono text-xs text-slate">{item.reason}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="border-t border-rule pt-4">
          {!selected ? (
            <p className="text-sm text-slate">Select a message to read it.</p>
          ) : (
            <div className="flex flex-col gap-4">
              <div>
                <p className="font-medium">{selected.name}</p>
                <p className="text-sm text-slate">
                  {selected.email} {selected.organization ? `· ${selected.organization}` : ""}
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-slate">
                  {selected.reason} · Delivery: {selected.emailDelivery}
                  {selected.emailDeliveryError ? ` (${selected.emailDeliveryError})` : ""}
                </p>
              </div>
              <p className="whitespace-pre-wrap text-sm">{selected.message}</p>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    patchMutation.mutate({
                      id: selected._id,
                      patch: { status: selected.status === "archived" ? "read" : "archived" },
                    })
                  }
                >
                  {selected.status === "archived" ? "Restore" : "Archive"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigator.clipboard.writeText(selected.email)}
                >
                  Copy email
                </Button>
                {selected.emailDelivery === "failed" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => retryMutation.mutate(selected._id)}
                    disabled={retryMutation.isPending}
                  >
                    Retry notification
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (confirm("Delete this message?")) deleteMutation.mutate(selected._id);
                  }}
                >
                  Delete
                </Button>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="notes" className="font-mono text-xs uppercase tracking-widest text-slate">
                  Private notes (never shown publicly)
                </label>
                <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} />
                <Button
                  size="sm"
                  className="w-fit"
                  onClick={() =>
                    patchMutation.mutate({ id: selected._id, patch: { internalNotes: notes } })
                  }
                >
                  Save note
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
