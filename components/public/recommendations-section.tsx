"use client";

import { useState } from "react";
import type { Recommendation } from "@/models/types";

// Hidden entirely when there's nothing published — CLAUDE.md §20: "No
// recommendations: hide the public section instead of showing placeholder
// praise."
export function RecommendationsSection({
  recommendations,
}: {
  recommendations: Recommendation[];
}) {
  const [index, setIndex] = useState(0);

  if (recommendations.length === 0) return null;

  const current = recommendations[index];

  return (
    <section id="recommendations" className="border-b border-rule px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="mb-12 font-mono text-sm uppercase tracking-widest text-slate">
          05 / Professional Recommendations
        </p>

        <blockquote className="font-serif text-2xl italic leading-relaxed sm:text-3xl">
          &ldquo;{current.quotation}&rdquo;
        </blockquote>

        <div className="mt-8 flex items-center justify-between">
          <div>
            <p className="font-medium">{current.personName}</p>
            <p className="text-sm text-slate">
              {current.position} · {current.organization}
            </p>
          </div>
          {recommendations.length > 1 && (
            <div className="flex items-center gap-3 font-mono text-xs text-slate">
              <button
                type="button"
                onClick={() => setIndex((i) => (i - 1 + recommendations.length) % recommendations.length)}
                aria-label="Previous recommendation"
                className="rounded-md border border-rule px-3 py-2 hover:border-ink"
              >
                ←
              </button>
              <span>
                {String(index + 1).padStart(2, "0")} / {String(recommendations.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setIndex((i) => (i + 1) % recommendations.length)}
                aria-label="Next recommendation"
                className="rounded-md border border-rule px-3 py-2 hover:border-ink"
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
