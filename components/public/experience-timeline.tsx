import { ExpandableRow } from "@/components/public/expandable-row";
import type { Experience } from "@/models/types";

function formatRange(start: Date, end?: Date, isCurrent?: boolean) {
  const startYear = new Date(start).getFullYear();
  if (isCurrent) return `${startYear}—Now`;
  const endYear = end ? new Date(end).getFullYear() : startYear;
  return startYear === endYear ? `${startYear}` : `${startYear}—${endYear}`;
}

export function ExperienceTimeline({ experiences }: { experiences: Experience[] }) {
  if (experiences.length === 0) {
    return (
      <section id="experience" className="border-b border-rule px-6 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-xs uppercase tracking-widest text-slate">
            02 / Experience — records will appear here once published.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="border-b border-rule px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="mb-12 font-mono text-sm uppercase tracking-widest text-slate">
          02 / Experience
        </p>

        {experiences.map((experience) => (
          <div
            key={experience._id}
            className="grid grid-cols-1 gap-4 border-t border-rule py-8 first:border-t sm:grid-cols-[140px_1fr]"
          >
            <p className="font-mono text-sm text-slate">
              {formatRange(experience.startDate, experience.endDate, experience.isCurrent)}
            </p>
            <div>
              <p className="text-lg font-medium">{experience.organization}</p>
              <p className="text-sm text-slate">{experience.role}</p>

              {experience.responsibilities.length > 0 && (
                <div className="mt-4">
                  {experience.responsibilities.map((item) => (
                    <ExpandableRow key={item.theme} title={item.theme} summary="">
                      <p className="max-w-xl text-sm text-slate">{item.detail}</p>
                    </ExpandableRow>
                  ))}
                </div>
              )}

              {experience.skillTags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {experience.skillTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-rule px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-slate"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
