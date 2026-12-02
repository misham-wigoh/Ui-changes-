import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react";
import { getCaseStudies, getCaseStudy, getRelatedCaseStudies } from "@/lib/caseStudies";
import { ServiceCta } from "@/components/services/ServiceDetailSections";

const SITE = "https://www.aimarketingtechnology.com";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return { title: "Case study not found | AI Marketing Technology" };
  }

  return {
    title: `${study.company} Case Study | AI Marketing Technology`,
    description: study.summary,
    alternates: { canonical: `${SITE}/case-studies/${study.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE}/case-studies/${study.slug}`,
      title: `${study.company} — ${study.title}`,
      description: study.summary,
      images: [{ url: study.coverImage }],
    },
  };
}

export default async function SingleCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const related = getRelatedCaseStudies(study.slug, 3);

  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      <article className="px-4 pb-16 pt-28 sm:px-6 sm:pt-34 lg:px-8">
        <div className="mx-auto max-w-[1160px]">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 rounded-full bg-ui-100 px-3.5 py-1.5 text-[12.5px] font-medium text-ui-700 transition-colors hover:bg-ui-200 hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to Case Studies
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-[13.5px] font-medium text-ui-500">
            <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">{study.industry}</span>
            <span className="text-ui-900">{study.company}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden="true" />
              {study.location}
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" />
              {study.timeframe}
            </span>
          </div>

          <h1 className="mt-5 max-w-[24ch] text-balance text-[clamp(2.1rem,4.4vw,3.6rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-ink">
            {study.title}
          </h1>

          <p className="mt-5 max-w-[65ch] text-[17px] leading-relaxed text-ui-600">{study.summary}</p>

          {/* Cover Image */}
          <div className="relative mt-9 aspect-[16/9] max-h-[30rem] w-full overflow-hidden rounded-[24px] border border-ui-200/80 md:rounded-[32px]">
            <Image
              src={study.coverImage}
              alt={study.coverAlt}
              fill
              priority
              sizes="(min-width: 1160px) 1160px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Key Results Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 rounded-[24px] border border-ui-200 bg-ui-50/70 p-6 sm:grid-cols-4 md:p-8">
            {study.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="tabular-nums text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-none text-brand-700">
                  {metric.value}
                </p>
                <p className="mt-2 text-[13.5px] leading-snug text-ui-600">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Narrative + Sidebar */}
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
            <div className="max-w-[68ch] space-y-10">
              <section>
                <h2 className="text-[1.55rem] font-semibold tracking-[-0.02em] text-ui-950">The Challenge</h2>
                <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-ui-700">
                  {study.challenge.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-[1.55rem] font-semibold tracking-[-0.02em] text-ui-950">The AiMT Solution</h2>
                <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-ui-700">
                  {study.solution.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-[1.55rem] font-semibold tracking-[-0.02em] text-ui-950">Execution Timeline</h2>
                <ol className="mt-5 space-y-4">
                  {study.timeline.map((step) => (
                    <li
                      key={step.phase}
                      className="rounded-2xl border border-ui-200/80 bg-ui-50/50 p-5"
                    >
                      <p className="tabular-nums text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-700">
                        {step.phase}
                      </p>
                      <h3 className="mt-1 text-[17px] font-semibold text-ui-950">{step.title}</h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-ui-600">{step.summary}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h2 className="text-[1.55rem] font-semibold tracking-[-0.02em] text-ui-950">
                  Verified Business Impact
                </h2>
                <ul className="mt-4 space-y-3">
                  {study.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3 text-[16px] leading-relaxed text-ui-700">
                      <CheckCircle2 className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar: Snapshot & Products Used */}
            <aside className="rounded-[24px] border border-ui-200 bg-ui-50/60 p-6 lg:sticky lg:top-28">
              <h2 className="text-[14px] font-semibold uppercase tracking-[0.06em] text-ui-500">Client Snapshot</h2>
              <dl className="mt-4 space-y-3 border-b border-ui-200 pb-5 text-[14px]">
                <div>
                  <dt className="text-ui-500">Company</dt>
                  <dd className="font-medium text-ui-950">{study.company}</dd>
                </div>
                <div>
                  <dt className="text-ui-500">Industry</dt>
                  <dd className="font-medium text-ui-950">{study.industry}</dd>
                </div>
                <div>
                  <dt className="text-ui-500">Footprint</dt>
                  <dd className="font-medium text-ui-950">{study.location}</dd>
                </div>
                <div>
                  <dt className="text-ui-500">Rollout</dt>
                  <dd className="font-medium text-ui-950">{study.timeframe}</dd>
                </div>
              </dl>

              <h3 className="mt-5 text-[14px] font-semibold uppercase tracking-[0.06em] text-ui-500">
                AiMT Products Used
              </h3>
              <ul className="mt-3 space-y-2">
                {study.productsUsed.map((product) => (
                  <li key={product.href}>
                    <Link
                      href={product.href}
                      className="group flex items-center justify-between rounded-xl border border-ui-200 bg-white px-3.5 py-2.5 text-[14px] font-medium text-ui-800 transition-colors hover:border-brand-300 hover:text-brand-700"
                    >
                      <span>{product.name}</span>
                      <ArrowRight className="size-4 text-ui-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-ui-200/70 bg-ui-50/40 px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1160px]">
            <h2 className="text-[1.6rem] font-medium tracking-[-0.02em] text-ink">More Case Studies</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/case-studies/${item.slug}`}
                  className="group rounded-2xl border border-ui-200 bg-white p-5 transition-shadow hover:shadow-md"
                >
                  <p className="text-[12px] font-medium text-brand-700">{item.industry}</p>
                  <h3 className="mt-2 text-[1.05rem] font-medium leading-snug text-ui-950 group-hover:text-brand-700">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceCta
        title="Want results like this for your business?"
        description="Book a free 20-minute strategy call and see how AiMT can automate your listings, reviews, and customer conversations."
        buttonText="Get Started"
      />
    </div>
  );
}
