import type { Metadata } from "next";
import { getActiveCvVersion } from "@/features/cv";
import { safeFetch } from "@/lib/utils/safe-fetch";

export const metadata: Metadata = {
  title: "CV",
  description: "Download Warsame Mohamed Kahiye's CV.",
};

export default async function CvPage() {
  const activeCv = await safeFetch(getActiveCvVersion, null);

  return (
    <section className="flex flex-1 flex-col items-start justify-center px-6 py-24 sm:px-10">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <p className="font-mono text-xs uppercase tracking-widest text-slate">CV</p>
        <h1 className="font-sans text-4xl font-semibold sm:text-5xl">
          Warsame Mohamed Kahiye
        </h1>

        {activeCv ? (
          <>
            <p className="text-slate">
              Current version: <span className="font-mono">{activeCv.label}</span>
            </p>
            <a
              href="/api/cv"
              className="w-fit rounded-md bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper hover:bg-slate"
            >
              Download PDF
            </a>
          </>
        ) : (
          <p role="status" className="max-w-md text-slate">
            A CV is not currently available for download. Please check back
            shortly or use the contact form to request one directly.
          </p>
        )}
      </div>
    </section>
  );
}
