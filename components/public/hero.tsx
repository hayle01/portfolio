import Link from "next/link";
import { ExpertiseMarquee } from "@/components/public/expertise-marquee";

export function Hero({ currentAccaTitle }: { currentAccaTitle?: string }) {
  return (
    <section className="relative flex min-h-[90vh] flex-col justify-center overflow-hidden border-b border-rule px-6 py-24 sm:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--rule)_1px,transparent_1px),linear-gradient(90deg,var(--rule)_1px,transparent_1px)] bg-[size:64px_64px] opacity-40"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10">
        <h1 className="font-sans text-[clamp(2.75rem,9vw,7rem)] font-semibold leading-[0.95] tracking-tight">
          WARSAME
          <br />
          MOHAMED KAHIYE
        </h1>

        <div className="flex max-w-2xl flex-col gap-4">
          <p className="font-mono text-sm uppercase tracking-widest text-slate">
            Accounting &amp; Finance Professional · ACCA Part-Qualified
          </p>
          <p className="font-serif text-2xl italic leading-relaxed sm:text-3xl">
            Financial clarity, reliable systems, and reporting that
            decision-makers can trust.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#experience"
            className="rounded-md bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-paper hover:bg-slate"
          >
            View experience
          </a>
          <Link
            href="/cv"
            className="rounded-md border border-ink px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-soft-green"
          >
            Download CV
          </Link>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-widest text-slate">
          <span>Mogadishu, Somalia</span>
          {currentAccaTitle && <span>Currently progressing through {currentAccaTitle}</span>}
        </div>
      </div>

      <ExpertiseMarquee />
    </section>
  );
}
