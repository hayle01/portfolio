"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// Shared data layer behind every simple content editor (experience, ACCA
// exams, education, certificates, recommendations, insights) — CLAUDE.md
// §9.6 asks for one consistent editorial pattern across all of them.
export function useAdminResource<T extends { _id: string }>(resource: string) {
  const queryClient = useQueryClient();
  const queryKey = ["admin-resource", resource];

  const listQuery = useQuery({
    queryKey,
    queryFn: async (): Promise<T[]> => {
      const response = await fetch(`/api/admin/${resource}`);
      if (!response.ok) throw new Error("Failed to load records");
      const body = await response.json();
      return body.items;
    },
  });

  function invalidate() {
    return queryClient.invalidateQueries({ queryKey });
  }

  const createMutation = useMutation({
    mutationFn: async (input: Record<string, unknown>) => {
      const response = await fetch(`/api/admin/${resource}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error?.message ?? body.error ?? "Failed to create");
      return body.item as T;
    },
    onSuccess: () => {
      toast.success("Created");
      invalidate();
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, input }: { id: string; input: Record<string, unknown> }) => {
      const response = await fetch(`/api/admin/${resource}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error?.message ?? body.error ?? "Failed to update");
      return body.item as T;
    },
    onMutate: async ({ id, input }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<T[]>(queryKey);
      queryClient.setQueryData<T[]>(queryKey, (old) =>
        old?.map((item) => (item._id === id ? { ...item, ...input } : item))
      );
      return { previous };
    },
    onError: (error: Error, _vars, context) => {
      toast.error(error.message);
      if (context?.previous) queryClient.setQueryData(queryKey, context.previous);
    },
    onSuccess: () => toast.success("Saved"),
    onSettled: () => invalidate(),
  });

  const removeMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/admin/${resource}/${id}`, { method: "DELETE" });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "Failed to delete");
    },
    onSuccess: () => {
      toast.success("Deleted");
      invalidate();
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const reorderMutation = useMutation({
    mutationFn: async (order: string[]) => {
      const response = await fetch(`/api/admin/${resource}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order }),
      });
      if (!response.ok) throw new Error("Failed to reorder");
    },
    onSuccess: () => invalidate(),
    onError: () => toast.error("Failed to reorder"),
  });

  return { listQuery, createMutation, updateMutation, removeMutation, reorderMutation };
}
