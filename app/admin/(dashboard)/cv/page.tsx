"use client";

import { useState, type FormEvent } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { CvVersion } from "@/models/types";

async function fetchCvVersions(): Promise<{ items: CvVersion[] }> {
  const response = await fetch("/api/admin/cv");
  if (!response.ok) throw new Error("Failed to load CV versions");
  return response.json();
}

export default function AdminCvPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({ queryKey: ["admin-cv"], queryFn: fetchCvVersions });
  const [uploading, setUploading] = useState(false);

  const activateMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/cv/${id}/activate`, { method: "POST" });
      if (!response.ok) throw new Error("Failed to activate");
    },
    onSuccess: () => {
      toast.success("Active version updated");
      queryClient.invalidateQueries({ queryKey: ["admin-cv"] });
    },
    onError: () => toast.error("Failed to activate"),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/cv/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete");
    },
    onSuccess: () => {
      toast.success("Deleted");
      queryClient.invalidateQueries({ queryKey: ["admin-cv"] });
    },
    onError: () => toast.error("Failed to delete"),
  });

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUploading(true);
    // Captured before the `await` below — React nulls `event.currentTarget`
    // once the synchronous part of the handler finishes.
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/admin/cv", { method: "POST", body: formData });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "Upload failed");
      toast.success("CV uploaded");
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["admin-cv"] });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-semibold">CV Manager</h1>

      <form onSubmit={handleUpload} className="flex max-w-md flex-col gap-4 border-b border-rule pb-8">
        <div className="flex flex-col gap-2">
          <Label htmlFor="label">Version label</Label>
          <Input id="label" name="label" required placeholder="e.g. 2026 — Finance & ERP" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="file">PDF file (max 10MB)</Label>
          <Input id="file" name="file" type="file" accept="application/pdf" required />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isPublic" value="true" defaultChecked />
          Public
        </label>
        <Button type="submit" disabled={uploading} className="w-fit">
          {uploading ? "Uploading…" : "Upload"}
        </Button>
      </form>

      {isLoading && <p className="text-sm text-slate">Loading…</p>}
      {isError && <p className="text-sm text-danger">Failed to load CV versions.</p>}

      {data?.items && data.items.length > 0 && (
        <ol className="divide-y divide-rule border-t border-rule">
          {data.items.map((version) => (
            <li key={version._id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span className={cn("flex-1", version.isActive && "font-medium")}>
                {version.label} {version.isActive && "· Active"}
              </span>
              <span className="font-mono text-xs text-slate">
                {(version.fileSize / (1024 * 1024)).toFixed(1)}MB · {version.downloadCount} downloads
              </span>
              <div className="flex gap-2">
                {!version.isActive && (
                  <Button variant="outline" size="sm" onClick={() => activateMutation.mutate(version._id)}>
                    Set active
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (confirm("Delete this CV version?")) deleteMutation.mutate(version._id);
                  }}
                >
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
