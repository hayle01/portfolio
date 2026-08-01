import { AdminNav } from "@/components/admin/admin-nav";
import { StatusStrip } from "@/components/admin/status-strip";
import { QueryProvider } from "@/providers/query-provider";
import { Toaster } from "@/components/ui/sonner";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <div className="flex min-h-screen">
        <aside className="hidden w-56 shrink-0 border-r border-[rgba(242,239,231,0.14)] bg-ink text-paper md:block">
          <AdminNav />
        </aside>
        <div className="flex flex-1 flex-col">
          <StatusStrip />
          <main className="flex-1 bg-paper px-6 py-8 sm:px-10">{children}</main>
        </div>
      </div>
      <Toaster />
    </QueryProvider>
  );
}
