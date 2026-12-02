"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, Sparkles } from "lucide-react";
import type { BlogPostView } from "@/lib/wordpress";
import { ServiceCta } from "@/components/services/ServiceDetailSections";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const CAROUSEL_GRADIENTS = [
  "linear-gradient(135deg, var(--color-brand-amber) 0%, var(--color-brand-rose) 100%)",
  "linear-gradient(135deg, var(--color-brand-sky) 0%, var(--color-brand-blue) 100%)",
  "linear-gradient(135deg, var(--color-brand-violet) 0%, var(--color-brand-indigo) 100%)",
  "linear-gradient(135deg, var(--color-brand-emerald) 0%, var(--color-brand-cyan-deep) 100%)",
  "linear-gradient(135deg, var(--color-ink) 0%, var(--color-brand-900) 100%)",
] as const;

/** Animated warm-orange waveform icon beside the hero headline. */
function WaveformGlyph({ reduced }: { reduced: boolean }) {
  const bars = [10, 18, 12, 26, 36, 22, 32, 16, 24, 12];
  return (
    <span
      aria-hidden="true"
      className="ml-2 inline-flex h-[0.75em] items-center gap-[3px] align-middle"
    >
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-[3.5px] rounded-full bg-gradient-to-t from-brand-600 to-brand-cyan"
          style={{ height: `${Math.round((h / 36) * 100)}%` }}
          animate={reduced ? undefined : { scaleY: [0.65, 1.1, 0.65] }}
          transition={{ duration: 1.4 + (i % 4) * 0.25, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }}
        />
      ))}
    </span>
  );
}

export default function BlogArchive({
  posts,
  categories,
}: {
  posts: BlogPostView[];
  categories: string[];
}) {
  const reduce = usePrefersReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const featuredPosts = useMemo(() => {
    const featured = posts.filter((post) => post.featured);
    return featured.length > 0 ? featured : posts.slice(0, 3);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.categories.includes(selectedCategory);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categories.some((category) => category.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  if (posts.length === 0) {
    return (
      <div className="min-h-screen bg-white font-hero text-ink">
        <section className="mx-auto max-w-[1320px] px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:px-8">
          <p className="inline-flex items-center gap-2 rounded-full bg-ui-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ui-500">
            <Sparkles className="size-3.5 text-brand-600" /> AiMT Insights
          </p>
          <h1 className="mt-5 max-w-[18ch] text-balance text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
            The blog is taking a short break.
          </h1>
          <p className="mt-4 max-w-[34rem] text-[15.5px] leading-relaxed text-ui-600">
            We could not load the latest articles right now. Please check back in a few minutes, or
            explore our products and services in the meantime.
          </p>
          <Link
            href="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-brand-600"
          >
            Explore products <ArrowRight className="size-4" />
          </Link>
        </section>
        <ServiceCta
          title="Ready to turn these strategies into growth?"
          description="Book a free 20-minute strategy call. We will show you how AiMT's AI products and services work together for your business."
          buttonText="Get Started"
        />
      </div>
    );
  }

  const totalSlides = featuredPosts.length;
  const slideIndex = totalSlides > 0 ? activeSlide % totalSlides : 0;
  const prevIdx = totalSlides > 0 ? (slideIndex - 1 + totalSlides) % totalSlides : 0;
  const nextIdx = totalSlides > 0 ? (slideIndex + 1) % totalSlides : 0;
  const current = featuredPosts[slideIndex];
  const prevPost = featuredPosts[prevIdx] ?? current;
  const nextPost = featuredPosts[nextIdx] ?? current;
  const slideGradient = (idx: number) => CAROUSEL_GRADIENTS[idx % CAROUSEL_GRADIENTS.length];

  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mist/70 via-brand-50/40 to-white pb-12 pt-28 sm:pt-34 md:pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-[46rem]"
          >
            <h1 className="text-[clamp(2.2rem,4.6vw,3.9rem)] font-light leading-[1.06] tracking-[-0.03em] text-ink">
              Insights on AI Conversations
              <span className="block">
                &amp; Smarter{" "}
                <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                  Workflows
                </em>
                <WaveformGlyph reduced={reduce} />
              </span>
            </h1>
            <p className="mt-4 max-w-[36rem] text-[15.5px] leading-relaxed text-ui-600 sm:text-[16.5px]">
              Explore ideas, strategies, and innovations shaping the future of AI-powered
              communication, automation, and productivity.
            </p>
          </motion.div>
        </div>

        {/* Featured Carousel Stage (center card + peeking side cards) */}
        <div className="relative mt-10 sm:mt-12">
          <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-5 px-4 sm:px-6 lg:px-8">
            {/* Left peeking card (desktop) */}
            <button
              type="button"
              onClick={() => setActiveSlide((slideIndex - 1 + totalSlides) % totalSlides)}
              aria-label={`Previous featured article: ${prevPost.title}`}
              className="hidden h-[300px] w-[14%] shrink-0 cursor-pointer overflow-hidden rounded-[22px] opacity-85 shadow-md transition-all duration-300 hover:opacity-100 xl:block"
              style={{ background: slideGradient(prevIdx) }}
            />

            {/* Main Active Featured Card */}
            <div className="w-full max-w-[920px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.slug}
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.38, ease: EASE }}
                  style={{ background: slideGradient(activeSlide) }}
                  className="group relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[26px] p-6 text-white shadow-[0_30px_65px_-25px_rgba(11,26,58,0.35)] sm:p-8 md:grid-cols-[1.15fr_0.85fr] md:p-9"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <p className="text-[12.5px] font-medium text-white/85">
                        {current.readTime} · {current.category} · {current.dateLabel}
                      </p>
                      <h2 className="mt-3 text-balance text-[clamp(1.45rem,2.5vw,2.05rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-white">
                        {current.title}
                      </h2>
                      <p className="mt-3 max-w-[34rem] text-[14.5px] leading-relaxed text-white/90">
                        {current.excerpt}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center gap-3">
                      <Link
                        href={`/blog/${current.slug}`}
                        aria-label={`Read ${current.title}`}
                        className="inline-flex size-10 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <ArrowRight className="size-4 text-brand-600" strokeWidth={2.3} />
                      </Link>
                      <Link
                        href={`/blog/${current.slug}`}
                        className="text-[13.5px] font-semibold text-white/95 underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                      >
                        Read full story
                      </Link>
                    </div>
                  </div>

                  {/* Right framed image + floating micro-badges */}
                  <Link
                    href={`/blog/${current.slug}`}
                    className="relative block h-[240px] overflow-hidden rounded-[18px] bg-white/15 shadow-lg sm:h-[268px]"
                  >
                    {current.coverImage ? (
                      <Image
                        src={current.coverImage}
                        alt={current.coverAlt}
                        fill
                        priority
                        sizes="(min-width: 768px) 380px, 100vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{ background: slideGradient(activeSlide) }}
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3 right-3 flex flex-col gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold text-ink shadow-sm backdrop-blur-sm">
                        <Sparkles className="size-3 text-brand-600" />
                        AiMT {current.category}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right peeking card (desktop) */}
            <button
              type="button"
              onClick={() => setActiveSlide((slideIndex + 1) % totalSlides)}
              aria-label={`Next featured article: ${nextPost.title}`}
              className="hidden h-[300px] w-[14%] shrink-0 cursor-pointer overflow-hidden rounded-[22px] opacity-85 shadow-md transition-all duration-300 hover:opacity-100 xl:block"
              style={{ background: slideGradient(nextIdx) }}
            />
          </div>

          {/* Carousel Controls & Dots */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSlide((slideIndex - 1 + totalSlides) % totalSlides)}
              aria-label="Previous slide"
              className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-ui-200 bg-white text-ink transition-colors hover:bg-ui-50 xl:hidden"
            >
              <ArrowLeft className="size-3.5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Featured articles">
              {featuredPosts.map((post, idx) => {
                const isOn = idx === slideIndex;
                return (
                  <button
                    key={post.slug}
                    type="button"
                    role="tab"
                    aria-selected={isOn}
                    aria-label={`Show ${post.title}`}
                    onClick={() => setActiveSlide(idx)}
                    className={cn(
                      "cursor-pointer rounded-full transition-all duration-300",
                      isOn ? "size-3 bg-ink" : "size-2 bg-ui-300 hover:bg-ui-400"
                    )}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setActiveSlide((slideIndex + 1) % totalSlides)}
              aria-label="Next slide"
              className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-ui-200 bg-white text-ink transition-colors hover:bg-ui-50 xl:hidden"
            >
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Archive Grid with Category Filter & Search */}
      <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-5 border-b border-ui-200/80 pb-7 lg:flex-row lg:items-center">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter articles by category">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600",
                      active
                        ? "bg-ink text-white shadow-sm"
                        : "bg-ui-50 text-ui-600 hover:bg-ui-100 hover:text-ink"
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ui-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="h-10 w-full rounded-full border border-ui-200 bg-white pl-10 pr-4 text-[13.5px] text-ink placeholder:text-ui-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
              />
            </div>
          </div>

          {/* Articles Grid */}
          {filteredPosts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, idx) => (
                <motion.article
                  key={post.slug}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, ease: EASE, delay: (idx % 3) * 0.06 }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-ui-200/80 shadow-[0_18px_40px_-28px_rgba(11,26,58,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_54px_-24px_rgba(11,26,58,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4"
                  >
                    <div className="relative h-52 overflow-hidden bg-ui-100">
                      {post.coverImage ? (
                        <Image
                          src={post.coverImage}
                          alt={post.coverAlt}
                          fill
                          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{ background: post.cardGradient }}
                        />
                      )}
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-ink shadow-xs backdrop-blur-sm">
                        {post.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-[12px] font-medium text-ui-500">
                          {post.dateLabel} · {post.readTime}
                        </p>
                        <h3 className="mt-2.5 text-[1.22rem] font-semibold leading-snug tracking-[-0.015em] text-ink transition-colors group-hover:text-brand-600">
                          {post.title}
                        </h3>
                        <p className="mt-2.5 line-clamp-2 text-[14px] leading-relaxed text-ui-600">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-ui-100 pt-4">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-7 items-center justify-center rounded-full bg-brand-50 text-[11px] font-bold text-brand-600">
                            {post.author.initials}
                          </span>
                          <span className="text-[12.5px] font-medium text-ui-700">{post.author.name}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-ink transition-colors group-hover:text-brand-600">
                          Read
                          <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-[24px] bg-ui-50/70 p-12 text-center">
              <p className="text-[16px] font-semibold text-ink">No articles match &ldquo;{query}&rdquo;</p>
              <p className="mt-1.5 text-[14px] text-ui-500">Try a different keyword or clear the category filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-600"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      <ServiceCta
        title="Ready to turn these strategies into growth?"
        description="Book a free 20-minute strategy call. We will show you how AiMT's AI products and services work together for your business."
        buttonText="Get Started"
      />
    </div>
  );
}
