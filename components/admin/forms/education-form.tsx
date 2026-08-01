"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Education } from "@/models/types";

function toDateInput(value?: Date | string) {
  return value ? new Date(value).toISOString().slice(0, 10) : "";
}

export function EducationForm({
  item,
  onSubmit,
  submitting,
}: {
  item: Education | null;
  onSubmit: (input: Record<string, unknown>) => void;
  submitting: boolean;
}) {
  const [isPublished, setIsPublished] = useState(item?.isPublished ?? false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSubmit({
      title: formData.get("title"),
      institution: formData.get("institution"),
      startDate: formData.get("startDate"),
      endDate: formData.get("endDate") || undefined,
      status: formData.get("status"),
      description: formData.get("description") || undefined,
      displayOrder: Number(formData.get("displayOrder") || 0),
      isPublished,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" defaultValue={item?.title} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="institution">Institution</Label>
        <Input id="institution" name="institution" defaultValue={item?.institution} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="startDate">Start date</Label>
          <Input id="startDate" name="startDate" type="date" defaultValue={toDateInput(item?.startDate)} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="endDate">End date</Label>
          <Input id="endDate" name="endDate" type="date" defaultValue={toDateInput(item?.endDate)} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="status">Status (e.g. &quot;Part-Qualified · Skills Level&quot;)</Label>
        <Input id="status" name="status" defaultValue={item?.status} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="description">Description (optional)</Label>
        <Textarea id="description" name="description" defaultValue={item?.description} rows={3} />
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
