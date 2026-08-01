"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Recommendation } from "@/models/types";

export function RecommendationForm({
  item,
  onSubmit,
  submitting,
}: {
  item: Recommendation | null;
  onSubmit: (input: Record<string, unknown>) => void;
  submitting: boolean;
}) {
  const [consentConfirmed, setConsentConfirmed] = useState(item?.consentConfirmed ?? false);
  const [isFeatured, setIsFeatured] = useState(item?.isFeatured ?? false);
  const [isPublished, setIsPublished] = useState(item?.isPublished ?? false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPublished && !consentConfirmed) {
      alert("Consent must be confirmed before a recommendation can be published.");
      return;
    }
    const formData = new FormData(event.currentTarget);
    onSubmit({
      quotation: formData.get("quotation"),
      personName: formData.get("personName"),
      position: formData.get("position"),
      organization: formData.get("organization"),
      relationship: formData.get("relationship"),
      photoUrl: formData.get("photoUrl") || undefined,
      consentConfirmed,
      isFeatured,
      displayOrder: Number(formData.get("displayOrder") || 0),
      isPublished,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="quotation">Quotation</Label>
        <Textarea id="quotation" name="quotation" defaultValue={item?.quotation} rows={4} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="personName">Name</Label>
          <Input id="personName" name="personName" defaultValue={item?.personName} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="position">Position</Label>
          <Input id="position" name="position" defaultValue={item?.position} required />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="organization">Organization</Label>
          <Input id="organization" name="organization" defaultValue={item?.organization} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="relationship">Relationship</Label>
          <Input id="relationship" name="relationship" defaultValue={item?.relationship} required />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="photoUrl">Photo URL (optional)</Label>
        <Input id="photoUrl" name="photoUrl" defaultValue={item?.photoUrl} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="displayOrder">Display order</Label>
        <Input id="displayOrder" name="displayOrder" type="number" defaultValue={item?.displayOrder ?? 0} />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={consentConfirmed}
          onChange={(e) => setConsentConfirmed(e.target.checked)}
        />
        Consent confirmed — this person approved public use of their quotation
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
        Featured
      </label>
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
