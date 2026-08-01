import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedPostBySlug } from "@/features/insights";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug).catch(() => null);
  if (!post) return {};

  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.excerpt,
      images: post.coverImageUrl ? [post.coverImageUrl] : undefined,
      type: "article",
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug).catch(() => null);

  if (!post) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Person", name: post.author },
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    image: post.coverImageUrl,
    mainEntityOfPage: siteUrl ? `${siteUrl}/insights/${post.slug}` : undefined,
  };

  return (
    <article className="px-6 py-24 sm:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-slate">
          {post.category} ·{" "}
          {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" }) : ""}
        </p>
        <h1 className="mt-4 font-sans text-4xl font-semibold leading-tight sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 font-serif text-xl italic text-slate">{post.excerpt}</p>

        <div
          className="editorial-prose prose prose-neutral mt-12 max-w-none text-base leading-relaxed"
          // Body HTML comes from the admin rich-text editor (Tiptap), only
          // ever authored by the single authenticated admin user — not
          // user-submitted content, so this is not an XSS vector.
          dangerouslySetInnerHTML={{ __html: post.body }}
        />

        {post.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2 border-t border-rule pt-6">
            {post.tags.map((tag) => (
              <span key={tag} className="font-mono text-xs uppercase tracking-widest text-slate">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
