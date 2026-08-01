import { ExpandableRow } from "@/components/public/expandable-row";
import type { Profile } from "@/models/types";

const FALLBACK_STATEMENT =
  "I help organisations maintain accurate financial records, improve accounting processes, and turn financial information into dependable operational insight.";

export function ProfileSection({ profile }: { profile: Profile | null }) {
  const statement = profile?.statement ?? FALLBACK_STATEMENT;
  const capabilities = profile?.capabilities ?? [];

  return (
    <section id="profile" className="border-b border-rule px-6 py-24 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-[120px_1fr]">
        <p className="font-mono text-sm uppercase tracking-widest text-slate">
          01 / Profile
        </p>

        <div className="flex flex-col gap-12">
          <p className="max-w-2xl font-serif text-2xl italic leading-relaxed sm:text-3xl">
            {statement}
          </p>

          {capabilities.length > 0 ? (
            <div>
              {capabilities.map((capability, index) => (
                <ExpandableRow
                  key={capability.title}
                  index={String(index + 1).padStart(2, "0")}
                  title={capability.title}
                  summary={capability.description}
                >
                  <p className="max-w-xl text-sm text-slate">{capability.description}</p>
                </ExpandableRow>
              ))}
            </div>
          ) : (
            <p className="font-mono text-xs uppercase tracking-widest text-slate">
              Capability index — to be published from the admin panel.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
