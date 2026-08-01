import type { Experience } from "@/models/types";

function formatYear(date?: Date) {
  return date ? new Date(date).getFullYear().toString() : "NOW";
}

export function CurrentRoleSection({ role }: { role: Experience | null }) {
  if (!role) return null;

  return (
    <section className="border-b border-rule bg-ink px-6 py-24 text-paper sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline justify-between border-b border-[rgba(242,239,231,0.18)] pb-6 font-mono text-xs uppercase tracking-widest text-[#9aa3a6]">
          <span>Current position</span>
          <span>{formatYear(role.startDate)}—Now</span>
        </div>

        <div className="mt-8 flex flex-col gap-2">
          <h2 className="font-sans text-4xl font-semibold sm:text-5xl">{role.role}</h2>
          <p className="font-mono text-sm uppercase tracking-widest text-audit-green">
            {role.organization}
          </p>
        </div>

        <div className="mt-12">
          {role.responsibilities.map((item) => (
            <div key={item.theme} className="border-t border-[rgba(242,239,231,0.14)] py-5">
              <p className="font-medium">{item.theme}</p>
              <p className="mt-2 max-w-xl text-sm text-[#9aa3a6]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
