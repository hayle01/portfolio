"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Profile } from "@/models/types";

async function fetchProfile(): Promise<{ item: Profile | null }> {
  const response = await fetch("/api/admin/profile");
  if (!response.ok) throw new Error("Failed to load profile");
  return response.json();
}

export default function AdminSettingsPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin-profile"], queryFn: fetchProfile });
  const [fields, setFields] = useState<Partial<Profile>>({});
  const [capabilitiesText, setCapabilitiesText] = useState("");

  useEffect(() => {
    // Syncing server-fetched profile data into locally editable form state
    // is the documented exception to this rule (react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes).
    /* eslint-disable react-hooks/set-state-in-effect */
    if (data?.item) {
      setFields(data.item);
      setCapabilitiesText(
        data.item.capabilities.map((c) => `${c.title} :: ${c.description}`).join("\n")
      );
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [data]);

  const saveMutation = useMutation({
    mutationFn: async (input: Record<string, unknown>) => {
      const response = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error?.message ?? "Failed to save");
      return body.item;
    },
    onSuccess: () => {
      toast.success("Profile saved");
      queryClient.invalidateQueries({ queryKey: ["admin-profile"] });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveMutation.mutate({
      name: fields.name ?? "",
      role: fields.role ?? "",
      location: fields.location ?? "",
      availability: fields.availability ?? "",
      statement: fields.statement ?? "",
      capabilities: capabilitiesText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [title, ...rest] = line.split("::");
          return { title: title.trim(), description: rest.join("::").trim() };
        }),
      email: fields.email || undefined,
      linkedin: fields.linkedin || undefined,
    });
  }

  if (isLoading) return <p className="text-sm text-slate">Loading…</p>;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <p className="text-sm text-slate">
        Profile content shown across the public site — hero, profile statement, and capability index.
      </p>

      <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={fields.name ?? ""} onChange={(e) => setFields((f) => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="role">Role</Label>
            <Input id="role" value={fields.role ?? ""} onChange={(e) => setFields((f) => ({ ...f, role: e.target.value }))} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" value={fields.location ?? ""} onChange={(e) => setFields((f) => ({ ...f, location: e.target.value }))} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="availability">Availability</Label>
            <Input id="availability" value={fields.availability ?? ""} onChange={(e) => setFields((f) => ({ ...f, availability: e.target.value }))} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="statement">Profile statement</Label>
          <Textarea
            id="statement"
            rows={3}
            value={fields.statement ?? ""}
            onChange={(e) => setFields((f) => ({ ...f, statement: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="capabilities">Capabilities (one per line: title :: description)</Label>
          <Textarea
            id="capabilities"
            rows={6}
            value={capabilitiesText}
            onChange={(e) => setCapabilitiesText(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Public email</Label>
            <Input id="email" value={fields.email ?? ""} onChange={(e) => setFields((f) => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="linkedin">LinkedIn URL</Label>
            <Input id="linkedin" value={fields.linkedin ?? ""} onChange={(e) => setFields((f) => ({ ...f, linkedin: e.target.value }))} />
          </div>
        </div>
        <Button type="submit" disabled={saveMutation.isPending} className="w-fit">
          {saveMutation.isPending ? "Saving…" : "Save"}
        </Button>
      </form>
    </div>
  );
}
