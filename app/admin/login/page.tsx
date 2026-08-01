"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setError(body?.error ?? "Unable to sign in.");
        setSubmitting(false);
        return;
      }

      const destination = searchParams.get("from") ?? "/admin/overview";
      router.push(destination);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col gap-6 rounded-md border border-[rgba(242,239,231,0.18)] bg-[#181d20] p-8"
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className="border-[rgba(242,239,231,0.24)] bg-[#0c0f11] text-paper placeholder:text-[#9aa3a6]"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="border-[rgba(242,239,231,0.24)] bg-[#0c0f11] text-paper placeholder:text-[#9aa3a6]"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-[#ff8a80]">
          {error}
        </p>
      )}

      <Button type="submit" disabled={submitting} className="bg-audit-green text-ink hover:bg-audit-green/90">
        {submitting ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-paper">
      <div className="mb-10 flex flex-col items-center gap-2">
        <span className="font-mono text-sm tracking-widest">WMK ADMIN</span>
        <h1 className="font-serif text-2xl italic">Sign in to continue</h1>
      </div>
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
