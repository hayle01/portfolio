import Link from "next/link";
import type { Profile } from "@/models/types";
import type { CvVersion } from "@/models/types";

export function SiteFooter({
  profile,
  activeCv,
}: {
  profile: Profile | null;
  activeCv: CvVersion | null;
}) {
  return (
    <footer className="px-6 py-24 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <h2 className="font-sans text-5xl font-semibold uppercase leading-[0.95] sm:text-7xl">
          Warsame
          <br />
          Mohamed
          <br />
          Kahiye
        </h2>

        <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-widest text-slate">
          <span>Accounting &amp; Finance Professional</span>
          <span>Mogadishu, Somalia</span>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-widest">
          {profile?.email && (
            <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
              Email
            </a>
          )}
          {profile?.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              LinkedIn
            </a>
          )}
          <Link href="/cv" className="underline underline-offset-4">
            Download CV{activeCv ? ` (${activeCv.label})` : ""}
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 font-mono text-xs text-slate">
          <span>Built around accuracy, transparency, and continuous learning.</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
