/**
 * WordPress (WPGraphQL) data for the blog.
 *
 * The WordPress site lives on its own Hostinger host. Pages fetch it on the server and cache
 * for five minutes, so the marketing site still renders instantly and never ships the WP
 * endpoint or credentials to the browser.
 */

const ENDPOINT =
  process.env.WORDPRESS_GRAPHQL_URL || "https://www.blog.aimarketingtechnology.com/graphql";

/** How long a fetched post list may be reused before Next revalidates it. */
const REVALIDATE_SECONDS = 300;

/* ---------- GraphQL types (only the fields we ask for) ---------- */

type WpImage = {
  node: {
    sourceUrl: string;
    altText?: string | null;
    mediaDetails?: { width: number | null; height: number | null } | null;
  } | null;
} | null;

type WpPostNode = {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  isSticky?: boolean | null;
  featuredImage: WpImage;
  author?: { node: { name: string } } | null;
  categories?: { nodes: { name: string; slug: string }[] } | null;
};

/* ---------- The shape the UI renders ---------- */

export type BlogPostView = {
  slug: string;
  title: string;
  /** Plain-text summary for cards and metadata. */
  excerpt: string;
  /** Sanitised article HTML, ready for the post body. */
  contentHtml: string;
  /** ISO date exactly as WordPress returns it. */
  date: string;
  /** Human date, e.g. "Jun 8, 2026". */
  dateLabel: string;
  category: string;
  categories: string[];
  readTime: string;
  author: { name: string; initials: string };
  coverImage: string | null;
  coverAlt: string;
  cardGradient: string;
  featured: boolean;
};

/* ---------- Presentation helpers ---------- */

// Global brand gradients from globals.css. A category always gets the same one.
const GRADIENTS = [
  "linear-gradient(135deg, var(--color-brand-blue) 0%, var(--color-brand-cyan-deep) 100%)",
  "linear-gradient(135deg, var(--color-brand-sky) 0%, var(--color-brand-blue) 100%)",
  "linear-gradient(135deg, var(--color-brand-violet) 0%, var(--color-brand-indigo) 100%)",
  "linear-gradient(135deg, var(--color-brand-emerald) 0%, var(--color-brand-cyan-deep) 100%)",
  "linear-gradient(135deg, var(--color-brand-amber) 0%, var(--color-brand-rose) 100%)",
  "linear-gradient(135deg, var(--color-ink) 0%, var(--color-brand-900) 100%)",
];

function gradientFor(key: string): string {
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  return GRADIENTS[hash % GRADIENTS.length];
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  mdash: "—",
  ndash: "–",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
};

function decodeEntities(value: string): string {
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity: string) => {
    if (entity.startsWith("#")) {
      const code =
        entity[1]?.toLowerCase() === "x"
          ? Number.parseInt(entity.slice(2), 16)
          : Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return ENTITIES[entity.toLowerCase()] ?? match;
  });
}

/** Strip tags and decode entities, for card copy and read-time maths. */
export function toPlainText(html: string): string {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\s+/g, " ")
    .trim();
}

function trimToWords(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function readTimeFor(html: string): string {
  const words = toPlainText(html).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}

function initialsFor(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "AI";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

/**
 * WordPress repeats the post title as the first block of the body. Drop it when it matches,
 * so the page's own <h1> is the only title on the page.
 */
function stripLeadingTitle(html: string, title: string): string {
  const trimmed = html.trim();
  const firstBlock = trimmed.match(/^<(h[1-6]|p)[^>]*>([\s\S]*?)<\/\1>/i);
  if (!firstBlock) return trimmed;
  const heading = toPlainText(firstBlock[2]).replace(/\s+/g, " ").toLowerCase();
  return heading === title.trim().toLowerCase() ? trimmed.slice(firstBlock[0].length).trim() : trimmed;
}

function mapPost(node: WpPostNode, featured: boolean): BlogPostView {
  const categories = node.categories?.nodes?.map((category) => category.name) ?? [];
  const category = categories[0] ?? "Insights";
  const body = stripLeadingTitle(node.content || "", node.title);
  const authorName = node.author?.node?.name?.trim() || "AiMT Editorial";

  return {
    slug: node.slug,
    title: decodeEntities(node.title),
    excerpt: trimToWords(toPlainText(body || node.excerpt || ""), 180),
    contentHtml: body || node.content || "",
    date: node.date,
    dateLabel: formatDate(node.date),
    category,
    categories,
    readTime: readTimeFor(body || node.content || ""),
    author: { name: authorName, initials: initialsFor(authorName) },
    coverImage: node.featuredImage?.node?.sourceUrl ?? null,
    coverAlt: node.featuredImage?.node?.altText || decodeEntities(node.title),
    cardGradient: gradientFor(category),
    featured,
  };
}

/* ---------- Requests ---------- */

const POST_FIELDS = /* GraphQL */ `
  id
  title
  slug
  date
  excerpt
  content
  isSticky
  featuredImage {
    node {
      sourceUrl
      altText
      mediaDetails {
        width
        height
      }
    }
  }
  author {
    node {
      name
    }
  }
  categories {
    nodes {
      name
      slug
    }
  }
`;

const LIST_QUERY = /* GraphQL */ `
  query BlogPosts($first: Int!) {
    posts(first: $first) {
      pageInfo {
        hasNextPage
      }
      nodes {
        ${POST_FIELDS}
      }
    }
  }
`;

const POST_QUERY = /* GraphQL */ `
  query BlogPost($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      ${POST_FIELDS}
    }
  }
`;

async function wpRequest<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T | null> {
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      console.error(`[blog] WordPress GraphQL responded ${response.status}`);
      return null;
    }

    const payload = (await response.json()) as { data?: T; errors?: unknown[] };
    if (payload.errors?.length) {
      console.error("[blog] WordPress GraphQL errors", payload.errors);
      return null;
    }

    return payload.data ?? null;
  } catch (error) {
    // The blog is not critical path: a WP outage should not take the page down.
    console.error("[blog] WordPress GraphQL request failed", error);
    return null;
  }
}

/** All published posts, newest first. Returns [] if WordPress is unreachable. */
export async function getBlogPosts(): Promise<BlogPostView[]> {
  const data = await wpRequest<{ posts: { nodes: WpPostNode[] } | null }>(LIST_QUERY, { first: 100 });
  const nodes = data?.posts?.nodes ?? [];
  // The archive carousel needs a few highlights: sticky posts first, then the newest three.
  return nodes.map((node, index) => mapPost(node, Boolean(node.isSticky) || index < 3));
}

/** One post by slug, or null when it does not exist / WordPress is unreachable. */
export async function getBlogPost(slug: string): Promise<BlogPostView | null> {
  const data = await wpRequest<{ post: WpPostNode | null }>(POST_QUERY, { slug });
  return data?.post ? mapPost(data.post, true) : null;
}

/** Up to `limit` other posts, preferring the same category. */
export async function getRelatedPosts(post: BlogPostView, limit = 3): Promise<BlogPostView[]> {
  const posts = await getBlogPosts();
  const others = posts.filter((item) => item.slug !== post.slug);
  const sameCategory = others.filter((item) =>
    item.categories.some((category) => post.categories.includes(category))
  );
  const rest = others.filter((item) => !sameCategory.includes(item));
  return [...sameCategory, ...rest].slice(0, limit);
}
