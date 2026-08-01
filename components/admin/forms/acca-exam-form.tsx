"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AccaExam } from "@/models/types";

function toDateInput(value?: Date | string) {
  return value ? new Date(value).toISOString().slice(0, 10) : "";
}

const STATUSES: AccaExam["status"][] = [
  "not-started",
  "planned",
  "in-progress",
  "awaiting-result",
  "passed",
  "exempted",
];

export function AccaExamForm({
  item,
  onSubmit,
  submitting,
}: {
  item: AccaExam | null;
  onSubmit: (input: Record<string, unknown>) => void;
  submitting: boolean;
}) {
  const [status, setStatus] = useState<AccaExam["status"]>(item?.status ?? "planned");
  const [showScore, setShowScore] = useState(item?.showScore ?? false);
  const [isPublished, setIsPublished] = useState(item?.isPublished ?? false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSubmit({
      title: formData.get("title"),
      code: formData.get("code"),
      legacyCode: formData.get("legacyCode") || undefined,
      journeyOrder: Number(formData.get("journeyOrder")),
      stage: formData.get("stage"),
      status,
      sittingDate: formData.get("sittingDate") || undefined,
      resultDate: formData.get("resultDate") || undefined,
      score: formData.get("score") ? Number(formData.get("score")) : undefined,
      showScore,
      notes: formData.get("notes") || undefined,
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
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="code">Code</Label>
          <Input id="code" name="code" defaultValue={item?.code} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="legacyCode">Legacy code (optional)</Label>
          <Input id="legacyCode" name="legacyCode" defaultValue={item?.legacyCode} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="journeyOrder">Journey order</Label>
          <Input id="journeyOrder" name="journeyOrder" type="number" min={1} defaultValue={item?.journeyOrder ?? 1} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="stage">Stage</Label>
          <Input id="stage" name="stage" defaultValue={item?.stage} required />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label>Status</Label>
        <Select value={status} onValueChange={(value) => setStatus(value as AccaExam["status"])}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="sittingDate">Sitting date</Label>
          <Input id="sittingDate" name="sittingDate" type="date" defaultValue={toDateInput(item?.sittingDate)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="resultDate">Result date</Label>
          <Input id="resultDate" name="resultDate" type="date" defaultValue={toDateInput(item?.resultDate)} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="score">Score (optional — never invent this)</Label>
        <Input id="score" name="score" type="number" min={0} max={100} defaultValue={item?.score} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={showScore} onChange={(e) => setShowScore(e.target.checked)} />
        Show score publicly
      </label>

      <div className="flex flex-col gap-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" name="notes" defaultValue={item?.notes} rows={2} />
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
