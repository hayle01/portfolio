"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/admin/overview", label: "Overview" },
  { href: "/admin/health", label: "Site Health" },
  { href: "/admin/seo", label: "SEO" },
  { href: "/admin/inbox", label: "Inbox" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/acca", label: "ACCA Journey" },
  { href: "/admin/education", label: "Education" },
  { href: "/admin/certificates", label: "Certificates" },
  { href: "/admin/recommendations", label: "Recommendations" },
  { href: "/admin/insights", label: "Insights" },
  { href: "/admin/cv", label: "CV Manager" },
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/activity", label: "Activity" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <nav className="flex h-full flex-col gap-1 p-4" aria-label="Admin navigation">
      <div className="mb-4 px-2 font-mono text-xs uppercase tracking-widest text-[#9aa3a6]">
        WMK Admin
      </div>
      <ul className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className={cn(
                "block rounded-md px-3 py-2 text-sm text-[#9aa3a6] hover:bg-[#1c2124] hover:text-paper",
                pathname.startsWith(item.href) && "bg-[#1c2124] text-paper"
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={handleLogout}
        className="rounded-md px-3 py-2 text-left text-sm text-[#9aa3a6] hover:bg-[#1c2124] hover:text-paper"
      >
        Sign out
      </button>
    </nav>
  );
}
