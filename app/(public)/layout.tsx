import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";
import { getProfile } from "@/features/profile";
import { getActiveCvVersion } from "@/features/cv";
import { safeFetch } from "@/lib/utils/safe-fetch";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [profile, activeCv] = await Promise.all([
    safeFetch(getProfile, null),
    safeFetch(getActiveCvVersion, null),
  ]);

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1 pt-18.25">{children}</main>
      <SiteFooter profile={profile} activeCv={activeCv} />
    </div>
  );
}
