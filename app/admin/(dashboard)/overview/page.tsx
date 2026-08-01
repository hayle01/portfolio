import Link from "next/link";
import { listInboxMessages } from "@/features/inbox";
import { postCrud } from "@/features/insights";
import { accaExamCrud } from "@/features/acca";
import { getActiveCvVersion } from "@/features/cv";
import { listRecentActivity } from "@/lib/activity";
import { safeFetch } from "@/lib/utils/safe-fetch";

export default async function AdminOverviewPage() {
  const [unread, allPosts, allAcca, activeCv, recentActivity] = await Promise.all([
    safeFetch(() => listInboxMessages({ status: "unread" }), []),
    safeFetch(() => postCrud.list({}), []),
    safeFetch(() => accaExamCrud.list({}), []),
    safeFetch(getActiveCvVersion, null),
    safeFetch(() => listRecentActivity(15), []),
  ]);

  const publishedPosts = allPosts.filter((post) => post.status === "published").length;
  const publishedAcca = allAcca.filter((exam) => exam.isPublished).length;

  const actionQueue = [
    unread.length > 0 ? `${unread.length} unread message${unread.length === 1 ? "" : "s"}` : null,
    !activeCv ? "No active CV set" : null,
  ].filter(Boolean) as string[];

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-semibold">Overview</h1>

      <div className="grid grid-cols-2 gap-6 border-y border-rule py-6 sm:grid-cols-4">
        <Metric label="Published articles" value={publishedPosts} />
        <Metric label="Unread messages" value={unread.length} />
        <Metric label="Published ACCA entries" value={publishedAcca} />
        <Metric label="Active CV" value={activeCv?.label ?? "None"} />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-slate">Action queue</h2>
          {actionQueue.length === 0 ? (
            <p className="text-sm text-slate">Nothing needs attention right now.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {actionQueue.map((item) => (
                <li key={item} className="border-b border-rule pb-2 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          )}
          <Link href="/admin/inbox" className="mt-4 inline-block text-sm underline underline-offset-4">
            Go to inbox →
          </Link>
        </div>

        <div>
          <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-slate">Recent activity</h2>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-slate">No activity recorded yet.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {recentActivity.map((entry) => (
                <li key={entry._id} className="flex items-baseline justify-between gap-4 border-b border-rule pb-2 text-sm">
                  <span>
                    {entry.actor} {entry.action}d {entry.entityType}
                  </span>
                  <span className="font-mono text-xs text-slate">
                    {new Date(entry.createdAt).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <p className="font-mono text-2xl font-semibold">{value}</p>
      <p className="text-xs text-slate">{label}</p>
    </div>
  );
}
