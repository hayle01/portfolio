"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { SeoSettings } from "@/models/types";

async function fetchSeo(): Promise<{ item: SeoSettings | null }> {
  const response = await fetch("/api/admin/seo");
  if (!response.ok) throw new Error("Failed to load SEO settings");
  return response.json();
}

export default function AdminSeoPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin-seo"], queryFn: fetchSeo });
  const [fields, setFields] = useState<Partial<SeoSettings>>({});

  useEffect(() => {
    // Syncing server-fetched settings into locally editable form state is
    // the documented exception to this rule (react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (data?.item) setFields(data.item);
  }, [data]);

  const saveMutation = useMutation({
    mutationFn: async (input: Record<string, unknown>) => {
      const response = await fetch("/api/admin/seo", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error?.message ?? "Failed to save");
      return body.item as SeoSettings;
    },
    onSuccess: () => {
      toast.success("SEO settings saved");
      queryClient.invalidateQueries({ queryKey: ["admin-seo"] });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveMutation.mutate({
      siteTitle: fields.siteTitle ?? "",
      titleTemplate: fields.titleTemplate ?? "%s",
      defaultDescription: fields.defaultDescription ?? "",
      canonicalDomain: fields.canonicalDomain ?? "",
      defaultSocialImage: fields.defaultSocialImage || undefined,
      socialProfiles: fields.socialProfiles ?? [],
      robotsIndex: fields.robotsIndex ?? true,
      authorName: fields.authorName ?? "",
    });
  }

  if (isLoading) return <p className="text-sm text-slate">Loading…</p>;

  const completenessFields = [
    fields.siteTitle,
    fields.defaultDescription,
    fields.canonicalDomain,
    fields.defaultSocialImage,
    fields.authorName,
  ];
  const completeness = Math.round(
    (completenessFields.filter(Boolean).length / completenessFields.length) * 100
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">SEO</h1>
        <p className="font-mono text-xs uppercase tracking-widest text-slate">
          {completeness}% complete — a completeness signal, not a ranking guarantee
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="siteTitle">Site title</Label>
          <Input
            id="siteTitle"
            value={fields.siteTitle ?? ""}
            onChange={(e) => setFields((f) => ({ ...f, siteTitle: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="titleTemplate">Title template</Label>
          <Input
            id="titleTemplate"
            value={fields.titleTemplate ?? ""}
            onChange={(e) => setFields((f) => ({ ...f, titleTemplate: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="defaultDescription">Default description</Label>
          <Textarea
            id="defaultDescription"
            rows={3}
            value={fields.defaultDescription ?? ""}
            onChange={(e) => setFields((f) => ({ ...f, defaultDescription: e.target.value }))}
          />
          <span className="text-xs text-slate">{(fields.defaultDescription ?? "").length}/300</span>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="canonicalDomain">Canonical domain</Label>
          <Input
            id="canonicalDomain"
            value={fields.canonicalDomain ?? ""}
            onChange={(e) => setFields((f) => ({ ...f, canonicalDomain: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="defaultSocialImage">Default social image URL</Label>
          <Input
            id="defaultSocialImage"
            value={fields.defaultSocialImage ?? ""}
            onChange={(e) => setFields((f) => ({ ...f, defaultSocialImage: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="authorName">Author name</Label>
          <Input
            id="authorName"
            value={fields.authorName ?? ""}
            onChange={(e) => setFields((f) => ({ ...f, authorName: e.target.value }))}
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={fields.robotsIndex ?? true}
            onChange={(e) => setFields((f) => ({ ...f, robotsIndex: e.target.checked }))}
          />
          Allow search engines to index the site
        </label>
        <Button type="submit" disabled={saveMutation.isPending} className="w-fit">
          {saveMutation.isPending ? "Saving…" : "Save"}
        </Button>
      </form>
    </div>
  );
}
