"use client";

import { useId, useState, type FormEvent } from "react";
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
import { HONEYPOT_FIELD_NAME } from "@/lib/security/honeypot";

const REASONS: Array<{ value: string; label: string }> = [
  { value: "employment-opportunity", label: "Employment opportunity" },
  { value: "erp-accounting-systems", label: "ERP or accounting systems" },
  { value: "finance-support", label: "Finance support" },
  { value: "professional-networking", label: "Professional networking" },
  { value: "other", label: "Other" },
];

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reason, setReason] = useState<string>("");
  const formId = useId();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    // Captured before the `await` below — React nulls `event.currentTarget`
    // once the synchronous part of the handler finishes, so reading it
    // after an await throws (and was previously being swallowed by the
    // catch block, masking a successful submission as a "network error").
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      organization: formData.get("organization"),
      reason: formData.get("reason"),
      message: formData.get("message"),
      [HONEYPOT_FIELD_NAME]: formData.get(HONEYPOT_FIELD_NAME),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setErrorMessage(body?.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
      setReason("");
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-rule bg-soft-green p-6">
        <p className="font-medium">Message received.</p>
        <p className="mt-1 text-sm text-slate">
          Thank you — your inquiry has been recorded and will be reviewed shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-name`}>Name</Label>
          <Input id={`${formId}-name`} name="name" required maxLength={120} autoComplete="name" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-email`}>Email</Label>
          <Input id={`${formId}-email`} name="email" type="email" required maxLength={200} autoComplete="email" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${formId}-organization`}>Organization (optional)</Label>
        <Input id={`${formId}-organization`} name="organization" maxLength={160} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${formId}-reason`}>Reason for contact</Label>
        <input type="hidden" name="reason" value={reason} />
        <Select value={reason} onValueChange={(value) => setReason(value ?? "")}>
          <SelectTrigger id={`${formId}-reason`} className="w-full">
            <SelectValue placeholder="Select a reason" />
          </SelectTrigger>
          <SelectContent>
            {REASONS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${formId}-message`}>Message</Label>
        <Textarea id={`${formId}-message`} name="message" required minLength={10} maxLength={4000} rows={6} />
      </div>

      {/* Honeypot — hidden from sighted and screen-reader users; bots that
          fill every field will trip it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this field empty</label>
        <input id={`${formId}-website`} name={HONEYPOT_FIELD_NAME} tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && errorMessage && (
        <p role="alert" className="text-sm text-danger">
          {errorMessage}
        </p>
      )}

      <Button type="submit" disabled={status === "submitting"} className="w-fit">
        {status === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
