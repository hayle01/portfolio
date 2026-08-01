"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-slate">
        Error
      </p>
      <h1 className="text-2xl font-semibold">Something went wrong.</h1>
      <p className="max-w-md text-slate">
        The page could not be rendered. You can try again, or come back later.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-md border border-rule px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-soft-green"
      >
        Try again
      </button>
    </main>
  );
}
