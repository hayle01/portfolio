import type { Education, Certificate } from "@/models/types";

function formatRange(start: Date, end?: Date) {
  const startYear = new Date(start).getFullYear();
  const endYear = end ? new Date(end).getFullYear() : "Present";
  return startYear === endYear ? `${startYear}` : `${startYear}—${endYear}`;
}

export function EducationSection({
  education,
  certificates,
}: {
  education: Education[];
  certificates: Certificate[];
}) {
  return (
    <section id="education" className="border-b border-rule px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="mb-12 font-mono text-sm uppercase tracking-widest text-slate">
          04 / Education &amp; Certificates
        </p>

        {education.length === 0 ? (
          <p className="font-mono text-xs uppercase tracking-widest text-slate">
            Education records will appear here once published.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {education.map((entry) => (
              <div key={entry._id} className="border-t border-rule pt-4">
                <p className="font-mono text-xs uppercase tracking-widest text-slate">
                  {formatRange(entry.startDate, entry.endDate)}
                </p>
                <p className="mt-2 text-lg font-medium">{entry.title}</p>
                <p className="text-sm text-slate">{entry.institution}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-audit-green">
                  {entry.status}
                </p>
              </div>
            ))}
          </div>
        )}

        {certificates.length > 0 && (
          <ol className="mt-16 divide-y divide-rule border-t border-rule">
            {certificates.map((certificate, index) => (
              <li key={certificate._id} className="flex items-center justify-between gap-4 py-4">
                <div className="flex items-baseline gap-6">
                  <span className="font-mono text-sm text-slate">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-medium">{certificate.title}</p>
                    <p className="text-sm text-slate">{certificate.issuer}</p>
                  </div>
                </div>
                {certificate.credentialUrl && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-widest underline underline-offset-4"
                  >
                    View credential
                  </a>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
