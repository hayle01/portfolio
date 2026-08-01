import Link from "next/link";
import type { Post } from "@/models/types";

export function InsightsIndex({ posts }: { posts: Post[] }) {
  return (
    <section id="insights" className="border-b border-rule px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-baseline justify-between">
          <p className="font-mono text-sm uppercase tracking-widest text-slate">06 / Insights</p>
          <Link href="/insights" className="font-mono text-xs uppercase tracking-widest underline underline-offset-4">
            View all
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="max-w-md font-serif text-xl italic text-slate">
            The first article is on its way. Insights on financial reporting,
            ERP implementation, and the ACCA journey will appear here.
          </p>
        ) : (
          <ol className="divide-y divide-rule border-t border-rule">
            {posts.map((post) => (
              <li key={post._id}>
                <Link
                  href={`/insights/${post.slug}`}
                  className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="font-mono text-sm text-slate">
                    {post.publishedAt
                      ? `${new Date(post.publishedAt).getFullYear()} / ${String(new Date(post.publishedAt).getMonth() + 1).padStart(2, "0")}`
                      : ""}
                  </span>
                  <span className="flex-1 text-lg">{post.title}</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-slate">
                    {post.readTimeMinutes} min
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
