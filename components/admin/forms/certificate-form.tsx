"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Certificate } from "@/models/types";

function toDateInput(value?: Date | string) {
  return value ? new Date(value).toISOString().slice(0, 10) : "";
}

export function CertificateForm({
  item,
  onSubmit,
  submitting,
}: {
  item: Certificate | null;
  onSubmit: (input: Record<string, unknown>) => void;
  submitting: boolean;
}) {
  const [isFeatured, setIsFeatured] = useState(item?.isFeatured ?? false);
  const [isPublished, setIsPublished] = useState(item?.isPublished ?? false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSubmit({
      title: formData.get("title"),
      issuer: formData.get("issuer"),
      issueDate: formData.get("issueDate"),
      expirationDate: formData.get("expirationDate") || undefined,
      credentialId: formData.get("credentialId") || undefined,
      credentialUrl: formData.get("credentialUrl") || undefined,
      description: formData.get("description") || undefined,
      displayOrder: Number(formData.get("displayOrder") || 0),
      isFeatured,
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
        <Label htmlFor="issuer">Issuer</Label>
        <Input id="issuer" name="issuer" defaultValue={item?.issuer} required />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="issueDate">Issue date</Label>
          <Input id="issueDate" name="issueDate" type="date" defaultValue={toDateInput(item?.issueDate)} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="expirationDate">Expiration date</Label>
          <Input id="expirationDate" name="expirationDate" type="date" defaultValue={toDateInput(item?.expirationDate)} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="credentialId">Credential ID</Label>
        <Input id="credentialId" name="credentialId" defaultValue={item?.credentialId} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="credentialUrl">Credential URL</Label>
        <Input id="credentialUrl" name="credentialUrl" defaultValue={item?.credentialUrl} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={item?.description} rows={3} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="displayOrder">Display order</Label>
        <Input id="displayOrder" name="displayOrder" type="number" defaultValue={item?.displayOrder ?? 0} />
      </div>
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
