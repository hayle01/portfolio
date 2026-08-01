import type { Metadata } from "next";
import Link from "next/link";
import { listPublishedPosts } from "@/features/insights";
import { safeFetch } from "@/lib/utils/safe-fetch";

export const metadata: Metadata = {
  title: "Insights",
  description: "Finance and career insights from Warsame Mohamed Kahiye.",
};

export default async function InsightsPage() {
  const posts = await safeFetch(listPublishedPosts, []);

  return (
    <section className="px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="mb-12 font-mono text-sm uppercase tracking-widest text-slate">Insights</p>

        {posts.length === 0 ? (
          <p className="max-w-md font-serif text-2xl italic text-slate">
            The first article is on its way. Insights on financial reporting,
            ERP implementation, and the ACCA journey will appear here.
          </p>
        ) : (
          <ol className="divide-y divide-rule border-t border-rule">
            {posts.map((post) => (
              <li key={post._id}>
                <Link
                  href={`/insights/${post.slug}`}
                  className="flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="font-mono text-sm text-slate">
                    {post.publishedAt
                      ? `${new Date(post.publishedAt).getFullYear()} / ${String(new Date(post.publishedAt).getMonth() + 1).padStart(2, "0")}`
                      : ""}
                  </span>
                  <span className="flex-1">
                    <span className="block text-lg">{post.title}</span>
                    <span className="mt-1 block text-sm text-slate">{post.excerpt}</span>
                  </span>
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
