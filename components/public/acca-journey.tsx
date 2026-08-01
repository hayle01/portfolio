"use client";

import { useId, useState } from "react";
import type { AccaExam } from "@/models/types";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<AccaExam["status"], string> = {
  passed: "Passed",
  "in-progress": "In progress",
  "awaiting-result": "Awaiting result",
  planned: "Planned",
  exempted: "Exempted",
  "not-started": "Not started",
};

const STATUS_COLOR: Record<AccaExam["status"], string> = {
  passed: "bg-audit-green",
  "in-progress": "bg-ink",
  "awaiting-result": "bg-warning",
  planned: "bg-rule",
  exempted: "bg-soft-green",
  "not-started": "bg-rule",
};

export function AccaJourney({
  exams,
  current,
}: {
  exams: AccaExam[];
  current: AccaExam | null;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(current?._id ?? null);
  const panelId = useId();
  const selected = exams.find((exam) => exam._id === selectedId) ?? current;

  if (exams.length === 0) {
    return (
      <section id="acca" className="border-b border-rule bg-soft-green px-6 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-widest text-slate">
            03 / ACCA Journey — exam records will appear here once published.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="acca" className="border-b border-rule bg-soft-green px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="mb-12 font-mono text-sm uppercase tracking-widest text-slate">
          03 / ACCA Journey
        </p>

        {current && (
          <div className="mb-16">
            <p className="font-mono text-xs uppercase tracking-widest text-slate">
              Paper {String(current.journeyOrder).padStart(2, "0")} in Warsame&apos;s journey
            </p>
            <h2 className="mt-2 font-sans text-4xl font-semibold uppercase leading-tight sm:text-6xl">
              {current.title}
            </h2>
            <p className="mt-2 font-mono text-sm uppercase tracking-widest">
              {current.code} · {STATUS_LABEL[current.status]}
            </p>
          </div>
        )}

        <div
          className="flex flex-wrap items-center gap-x-1 gap-y-3"
          role="list"
          aria-label="ACCA exam progress"
        >
          {exams.map((exam, index) => (
            <div key={exam._id} className="flex items-center gap-1" role="listitem">
              <button
                type="button"
                onClick={() => setSelectedId(exam._id)}
                aria-expanded={selectedId === exam._id}
                aria-controls={panelId}
                className={cn(
                  "flex items-center gap-2 rounded-md border border-rule px-3 py-2 font-mono text-xs uppercase tracking-widest transition-colors hover:border-ink",
                  selectedId === exam._id && "border-ink bg-paper-elevated"
                )}
              >
                <span
                  aria-hidden
                  className={cn("h-2 w-2 rounded-full", STATUS_COLOR[exam.status])}
                />
                {String(exam.journeyOrder).padStart(2, "0")} {exam.code}
              </button>
              {index < exams.length - 1 && (
                <span aria-hidden className="h-px w-4 bg-rule sm:w-8" />
              )}
            </div>
          ))}
        </div>

        {selected && (
          <div id={panelId} className="mt-12 max-w-xl border-t border-rule pt-8">
            <p className="text-lg font-medium">{selected.title}</p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest text-slate">
              <dt>Code</dt>
              <dd>
                {selected.code}
                {selected.legacyCode ? ` (formerly ${selected.legacyCode})` : ""}
              </dd>
              <dt>Stage</dt>
              <dd>{selected.stage}</dd>
              <dt>Status</dt>
              <dd>{STATUS_LABEL[selected.status]}</dd>
              {selected.sittingDate && (
                <>
                  <dt>Sitting date</dt>
                  <dd>{new Date(selected.sittingDate).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</dd>
                </>
              )}
              {selected.status === "passed" && (
                <>
                  <dt>Result</dt>
                  <dd>{selected.showScore && selected.score != null ? `${selected.score}%` : "Passed"}</dd>
                </>
              )}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
