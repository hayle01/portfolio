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
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import type { Post } from "@/models/types";

function toDateInput(value?: Date | string) {
  return value ? new Date(value).toISOString().slice(0, 10) : "";
}

const STATUSES: Post["status"][] = ["draft", "scheduled", "published"];

export function PostForm({
  item,
  onSubmit,
  submitting,
}: {
  item: Post | null;
  onSubmit: (input: Record<string, unknown>) => void;
  submitting: boolean;
}) {
  const [status, setStatus] = useState<Post["status"]>(item?.status ?? "draft");
  const [tags, setTags] = useState(item?.tags.join(", ") ?? "");
  const [body, setBody] = useState(item?.body ?? "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSubmit({
      title: formData.get("title"),
      slug: formData.get("slug"),
      excerpt: formData.get("excerpt"),
      body,
      coverImageUrl: formData.get("coverImageUrl") || undefined,
      category: formData.get("category"),
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      author: formData.get("author"),
      readTimeMinutes: Number(formData.get("readTimeMinutes") || 5),
      status,
      publishedAt: formData.get("publishedAt") || undefined,
      seoTitle: formData.get("seoTitle") || undefined,
      seoDescription: formData.get("seoDescription") || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" defaultValue={item?.title} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="slug">Slug</Label>
        <Input id="slug" name="slug" defaultValue={item?.slug} pattern="[a-z0-9-]+" required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="excerpt">Excerpt</Label>
        <Textarea id="excerpt" name="excerpt" defaultValue={item?.excerpt} rows={2} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="body-editor">Body</Label>
        <div id="body-editor">
          <RichTextEditor content={body} onChange={setBody} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="coverImageUrl">Cover image URL</Label>
        <Input id="coverImageUrl" name="coverImageUrl" defaultValue={item?.coverImageUrl} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="category">Category</Label>
          <Input id="category" name="category" defaultValue={item?.category} required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="readTimeMinutes">Read time (minutes)</Label>
          <Input id="readTimeMinutes" name="readTimeMinutes" type="number" min={1} defaultValue={item?.readTimeMinutes ?? 5} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="tags">Tags (comma separated)</Label>
        <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="author">Author</Label>
        <Input id="author" name="author" defaultValue={item?.author ?? "Warsame Mohamed Kahiye"} required />
      </div>

      <div className="flex flex-col gap-2">
        <Label>Status</Label>
        <Select value={status} onValueChange={(value) => setStatus(value as Post["status"])}>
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

      <div className="flex flex-col gap-2">
        <Label htmlFor="publishedAt">Published date</Label>
        <Input id="publishedAt" name="publishedAt" type="date" defaultValue={toDateInput(item?.publishedAt)} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="seoTitle">SEO title (optional)</Label>
        <Input id="seoTitle" name="seoTitle" defaultValue={item?.seoTitle} maxLength={70} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="seoDescription">SEO description (optional)</Label>
        <Textarea id="seoDescription" name="seoDescription" defaultValue={item?.seoDescription} rows={2} maxLength={160} />
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving…" : "Save"}
      </Button>
    </form>
  );
}
