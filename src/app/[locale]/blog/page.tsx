import type { Metadata } from "next";
import BlogArchive from "@/components/blog/BlogArchive";
import { getBlogPosts } from "@/lib/wordpress";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "AiMT Insights — AI Marketing Blog | AI Marketing Technology",
  description:
    "Practical guides on AI conversations, local SEO, reviews, automation, CRM and social marketing for local businesses.",
  alternates: { canonical: "https://www.aimarketingtechnology.com/blog" },
  openGraph: {
    type: "website",
    url: "https://www.aimarketingtechnology.com/blog",
    title: "AiMT Insights — AI Marketing Blog",
    description:
      "Practical guides on AI conversations, local SEO, reviews, automation, CRM and social marketing for local businesses.",
  },
};

export default async function BlogArchivePage() {
  const posts = await getBlogPosts();

  const categories = [
    "All",
    ...Array.from(new Set(posts.flatMap((post) => post.categories))).sort((a, b) =>
      a.localeCompare(b)
    ),
  ];

  return <BlogArchive posts={posts} categories={categories} />;
}
