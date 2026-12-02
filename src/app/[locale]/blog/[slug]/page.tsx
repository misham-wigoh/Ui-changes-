import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import SharePostButtons from "@/components/blog/SharePostButtons";
import { ServiceCta } from "@/components/services/ServiceDetailSections";
import { getBlogPost, getRelatedPosts } from "@/lib/wordpress";

export const revalidate = 300;

const SITE = "https://www.aimarketingtechnology.com";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return { title: "Article not found | AiMT Insights" };
  }

  return {
    title: `${post.title} | AiMT Insights`,
    description: post.excerpt,
    alternates: { canonical: `${SITE}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE}/blog/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function SingleBlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post, 3);

  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      {/* Article header, meta and cover */}
      <article className="px-4 pb-12 pt-28 sm:px-6 sm:pt-34 lg:px-8">
        <div className="mx-auto max-w-[1320px]">
          <Link
            href="/blog"
            className="inline-flex items-center rounded-full bg-ui-100 px-3.5 py-1.5 text-[12px] font-medium text-ui-700 transition-colors hover:bg-ui-200 hover:text-ink"
          >
            Back to Blog
          </Link>

          <h1 className="mt-6 max-w-[20ch] text-balance text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
            {post.title}
          </h1>

          {/* Author & share row */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-50 text-[13px] font-bold text-brand-600 ring-1 ring-brand-100">
                {post.author.initials}
              </span>
              <div>
                <p className="text-[11.5px] text-ui-400">
                  Published by · {post.dateLabel} ·{" "}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="inline size-3" /> {post.readTime}
                  </span>
                </p>
                <p className="text-[14px] font-semibold text-ink">{post.author.name}</p>
              </div>
            </div>

            <SharePostButtons title={post.title} />
          </div>

          {/* Full-width rounded landscape cover */}
          {post.coverImage && (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[26px] bg-ui-100 shadow-[0_24px_60px_-28px_rgba(11,26,58,0.28)]">
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                fill
                priority
                sizes="(min-width: 1320px) 1320px, 100vw"
                className="object-cover object-center"
              />
            </div>
          )}

          {/* Article body, rendered from WordPress */}
          <div className="mx-auto mt-12 max-w-[840px]">
            <div className="wp-content" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          </div>
        </div>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="border-t border-ui-200/70 bg-ui-50/40 px-4 py-14 sm:px-6 md:py-16 lg:px-8">
          <div className="mx-auto max-w-[1320px]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-[1.6rem] font-semibold tracking-[-0.02em] text-ink">
                More from AiMT Insights
              </h2>
              <Link
                href="/blog"
                className="text-[13.5px] font-semibold text-brand-600 hover:underline"
              >
                View all articles
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col justify-between rounded-[22px] bg-white p-5 ring-1 ring-ui-200/80 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600">
                      {item.category}
                    </span>
                    <h3 className="mt-3 text-[1.1rem] font-semibold leading-snug text-ink transition-colors group-hover:text-brand-600">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-ui-600">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-ink group-hover:text-brand-600">
                    Read article
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceCta
        title="Ready to put AI workflows to work?"
        description="Book a free 20-minute strategy call. We will show you how AiMT automates conversations, local SEO, reviews, and CRM."
        buttonText="Get Started"
      />
    </div>
  );
}
