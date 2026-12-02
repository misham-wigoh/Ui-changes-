"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import type { CaseStudy } from "@/lib/caseStudies";
import { ServiceCta } from "@/components/services/ServiceDetailSections";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function CaseStudiesArchive({
  caseStudies,
  industries,
}: {
  caseStudies: CaseStudy[];
  industries: string[];
}) {
  const reduced = usePrefersReducedMotion();
  const [activeIndustry, setActiveIndustry] = useState("All");

  const filtered = useMemo(() => {
    if (activeIndustry === "All") return caseStudies;
    return caseStudies.filter((item) => item.industry === activeIndustry);
  }, [activeIndustry, caseStudies]);

  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      {/* Header */}
      <section className="relative isolate overflow-hidden px-4 pb-10 pt-28 sm:px-6 sm:pt-34 lg:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(56,189,248,0.14),transparent)] blur-3xl" />
        </div>

        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="max-w-[14ch] text-balance text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.035em] text-ink">
                Proven{" "}
                <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                  case studies
                </em>
              </h1>
              <p className="mt-4 max-w-[40rem] text-[16px] leading-relaxed text-ui-600">
                Real breakdowns of how local businesses, clinics, and multi-location teams use AiMT to turn search,
                reviews, and AI conversations into measurable growth.
              </p>
            </div>

            {industries.length > 2 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter case studies by industry">
                {industries.map((industry) => {
                  const active = industry === activeIndustry;
                  return (
                    <button
                      key={industry}
                      type="button"
                      onClick={() => setActiveIndustry(industry)}
                      className={cn(
                        "cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600",
                        active
                          ? "bg-ink text-white"
                          : "border border-ui-200 bg-white text-ui-700 hover:bg-ui-50 hover:text-ink"
                      )}
                    >
                      {industry}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      {featured && (
        <section className="px-4 pb-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1320px]">
            <motion.article
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="overflow-hidden rounded-[28px] border border-ui-200/90 bg-ui-50/50 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.12)] md:rounded-[36px]"
            >
              <Link
                href={`/case-studies/${featured.slug}`}
                className="group grid lg:grid-cols-[1.08fr_1fr]"
              >
                <div className="relative min-h-[18rem] overflow-hidden md:min-h-[24rem] lg:min-h-[30rem]">
                  <Image
                    src={featured.coverImage}
                    alt={featured.coverAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ui-950/45 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[12.5px] font-medium text-ink shadow-sm backdrop-blur-sm md:left-7 md:top-7">
                    {featured.industry}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 md:p-10 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-ui-500">
                      <span className="text-brand-700">{featured.company}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {featured.location}
                      </span>
                      <span>·</span>
                      <span>{featured.timeframe}</span>
                    </div>

                    <h2 className="mt-4 text-balance text-[clamp(1.5rem,2.4vw,2.25rem)] font-medium leading-[1.18] tracking-[-0.025em] text-ui-950 transition-colors group-hover:text-brand-700">
                      {featured.title}
                    </h2>

                    <p className="mt-4 text-[15.5px] leading-relaxed text-ui-600">{featured.summary}</p>
                  </div>

                  <div className="mt-8">
                    <div className="grid grid-cols-2 gap-3 border-y border-ui-200/80 py-5 sm:grid-cols-4">
                      {featured.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="tabular-nums text-[1.45rem] font-semibold leading-none text-brand-700">
                            {metric.value}
                          </p>
                          <p className="mt-1.5 text-[12px] leading-snug text-ui-500">{metric.label}</p>
                        </div>
                      ))}
                    </div>

                    <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-brand-700">
                      Read Case Study
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          </div>
        </section>
      )}

      {/* Additional Case Studies Grid */}
      {rest.length > 0 && (
        <section className="px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-[1320px] gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-ui-200 bg-white shadow-xs transition-shadow duration-300 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={study.coverImage}
                    alt={study.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[12.5px] font-medium text-brand-700">
                    {study.industry} · {study.company}
                  </p>
                  <h3 className="mt-2 text-[1.2rem] font-medium leading-snug text-ui-950 group-hover:text-brand-700">
                    {study.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-ui-600">{study.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold text-brand-700">
                    Read Case Study
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <ServiceCta
        title="Ready to write your growth story?"
        description="Book a free 20-minute strategy call. We will map out the fastest wins across listings, reviews, and AI automation for your business."
        buttonText="Get Started"
      />
    </div>
  );
}
