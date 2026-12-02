import type { Metadata } from "next";
import CaseStudiesArchive from "@/components/case-studies/CaseStudiesArchive";
import { getCaseStudies } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: "Case Studies — Proven Client Growth | AI Marketing Technology",
  description:
    "Explore how clinics, salons, restaurants, and multi-location businesses use AiMT to grow local visibility, reviews, and bookings.",
  alternates: { canonical: "https://www.aimarketingtechnology.com/case-studies" },
  openGraph: {
    type: "website",
    url: "https://www.aimarketingtechnology.com/case-studies",
    title: "Case Studies — Proven Client Growth | AI Marketing Technology",
    description:
      "Explore how clinics, salons, restaurants, and multi-location businesses use AiMT to grow local visibility, reviews, and bookings.",
  },
};

export default function CaseStudiesPage() {
  const studies = getCaseStudies();
  const industries = [
    "All",
    ...Array.from(new Set(studies.map((study) => study.industry))).sort((a, b) => a.localeCompare(b)),
  ];

  return <CaseStudiesArchive caseStudies={studies} industries={industries} />;
}
