"use client";

import {
  BarChart3,
  Calendar,
  DollarSign,
  Globe,
  Handshake,
  Lock,
  Phone,
  Star,
  Zap,
} from "lucide-react";
import IndustryTemplate, { type IndustryConfig } from "@/components/industries/IndustryTemplate";

const HEALTHCARE_CONFIG: IndustryConfig = {
  badge: "Healthcare",
  titleLead: "Never Miss A Patient Call",
  titleAccent: "With Healthcare AI",
  subtitle:
    "Answer every patient call 24/7, automate appointment reminders to cut no-shows by 40%, and build a 5-star clinic reputation.",
  heroImage: "/images/industry_section/healthcare.jpg",
  heroImageAlt: "AI healthcare patient scheduling and reception",
  heroStatLeft: { label: "Fewer No-Shows", value: "-40%" },
  heroStatRight: { value: "24/7", unit: "Patient Care", sub: "HIPAA-ready desk", pill: "Zero missed calls" },
  heroSocialCount: "4.9★",
  problemsHeading: { lead: "Better patient access,", accent: "less front-desk load." },
  problemsIntro: "Every call answered, every appointment confirmed, and every patient review handled with care.",
  problems: [
    {
      icon: Phone,
      problem: "Missed Calls = Lost Patients",
      description: "Your front desk can't answer every call during peak hours, leading to patients booking with competitors.",
      solution: "Conversations AI answers every call 24/7 in natural language, books appointments, and captures patient details—even after hours.",
    },
    {
      icon: Star,
      problem: "Negative Reviews Hurt Trust",
      description: "One bad review on Google can cost you dozens of new patients, but you don't have time to monitor and respond.",
      solution: "Reputation Management automates review requests, monitors sentiment, and helps you respond quickly to build a 5-star reputation.",
    },
    {
      icon: Calendar,
      problem: "Manual Appointment Scheduling Wastes Time",
      description: "Your staff spends hours on phone calls, confirmations, and rescheduling—time that could be spent on patient care.",
      solution: "AI Receptionist + Calendar Integration handles bookings, sends reminders, and reduces no-shows by 40%.",
    },
  ],
  benefitsHeading: { lead: "Built for clinics,", accent: "practices & hospitals." },
  benefitsIntro: "HIPAA-ready automation that respects patient privacy while keeping schedules full.",
  benefits: [
    { icon: Lock, headline: "Patient Data Security", description: "HIPAA-ready infrastructure ensures patient information is protected." },
    { icon: Globe, headline: "Multilingual Support", description: "Serve patients in Hindi, English, Tamil, and more regional languages." },
    { icon: BarChart3, headline: "Practice Insights", description: "See which services get the most inquiries, peak call times, and patient sentiment trends." },
    { icon: Zap, headline: "Instant Setup", description: "Go live in 24 hours—no complex integrations or IT support needed." },
    { icon: DollarSign, headline: "Affordable for SMBs", description: "Plans starting at ₹299/month—far cheaper than hiring another receptionist." },
    { icon: Handshake, headline: "Dedicated Support", description: "Our team configures your clinic hours, providers, and patient-safe workflows." },
  ],
  faqs: [
    {
      question: "Is patient communication handled securely?",
      answer: "Yes. Our healthcare workflows use HIPAA-ready infrastructure with strict access controls and consent handling.",
    },
    {
      question: "Can patients reschedule or confirm appointments automatically?",
      answer: "Yes. Automated SMS and WhatsApp reminders let patients confirm or reschedule without calling your front desk.",
    },
    {
      question: "How fast can our clinic go live?",
      answer: "Most clinics go live within 24 hours with zero disruption to your existing front-desk workflow.",
    },
  ],
  ctaTitle: "Ready to modernize your patient experience?",
  ctaDescription: "Book a free 20-minute strategy call. We will show you how AiMT handles patient calls, bookings, and reviews 24/7.",
  ctaButtonText: "Get Started",
};

export default function HealthcareIndustryPage() {
  return <IndustryTemplate config={HEALTHCARE_CONFIG} />;
}
