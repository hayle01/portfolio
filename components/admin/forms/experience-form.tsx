"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Experience } from "@/models/types";

function toDateInput(value?: Date | string) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}

export function ExperienceForm({
  item,
  onSubmit,
  submitting,
}: {
  item: Experience | null;
  onSubmit: (input: Record<string, unknown>) => void;
  submitting: boolean;
}) {
  const [responsibilities, setResponsibilities] = useState(
    item?.responsibilities.map((r) => `${r.theme} :: ${r.detail}`).join("\n") ?? ""
  );
  const [skillTags, setSkillTags] = useState(item?.skillTags.join(", ") ?? "");
  const [isCurrent, setIsCurrent] = useState(item?.isCurrent ?? false);
  const [isPublished, setIsPublished] = useState(item?.isPublished ?? false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    onSubmit({
      role: formData.get("role"),
      organization: formData.get("organization"),
      location: formData.get("location"),
      startDate: formData.get("startDate"),
      endDate: isCurrent ? undefined : formData.get("endDate") || undefined,
      isCurrent,
      summary: formData.get("summary"),
      responsibilities: responsibilities
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [theme, ...rest] = line.split("::");
          return { theme: theme.trim(), detail: rest.join("::").trim() || theme.trim() };
        }),
      skillTags: skillTags.split(",").map((tag) => tag.trim()).filter(Boolean),
      displayOrder: Number(formData.get("displayOrder") || 0),
      isPublished,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="role">Role</Label>
          <Input id="role" name="role" defaultValue={item?.role} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="organization">Organization</Label>
          <Input id="organization" name="organization" defaultValue={item?.organization} required />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="location">Location</Label>
        <Input id="location" name="location" defaultValue={item?.location} required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="startDate">Start date</Label>
          <Input id="startDate" name="startDate" type="date" defaultValue={toDateInput(item?.startDate)} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="endDate">End date</Label>
          <Input id="endDate" name="endDate" type="date" defaultValue={toDateInput(item?.endDate)} disabled={isCurrent} />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={isCurrent} onChange={(e) => setIsCurrent(e.target.checked)} />
        This is the current role
      </label>

      <div className="flex flex-col gap-2">
        <Label htmlFor="summary">Summary</Label>
        <Textarea id="summary" name="summary" defaultValue={item?.summary} rows={3} required />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="responsibilities">Responsibilities (one per line: theme :: detail)</Label>
        <Textarea
          id="responsibilities"
          value={responsibilities}
          onChange={(e) => setResponsibilities(e.target.value)}
          rows={5}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="skillTags">Skill tags (comma separated)</Label>
        <Input id="skillTags" value={skillTags} onChange={(e) => setSkillTags(e.target.value)} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="displayOrder">Display order</Label>
        <Input id="displayOrder" name="displayOrder" type="number" defaultValue={item?.displayOrder ?? 0} />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
        Published
      </label>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}
