import { listRecentActivity } from "@/lib/activity";
import { safeFetch } from "@/lib/utils/safe-fetch";

export default async function AdminActivityPage() {
  const entries = await safeFetch(() => listRecentActivity(100), []);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Activity</h1>

      {entries.length === 0 ? (
        <p className="text-sm text-slate">No activity recorded yet.</p>
      ) : (
        <ol className="divide-y divide-rule border-t border-rule">
          {entries.map((entry) => (
            <li key={entry._id} className="flex items-baseline justify-between gap-4 py-3 text-sm">
              <span>
                <span className="font-medium">{entry.actor}</span> {entry.action}d {entry.entityType}
                {entry.entityId ? ` (${entry.entityId})` : ""}
              </span>
              <span className="font-mono text-xs text-slate">
                {new Date(entry.createdAt).toLocaleString()}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
