"use client";

import {
  BarChart3,
  Calendar,
  DollarSign,
  Globe,
  Handshake,
  PartyPopper,
  Phone,
  Star,
  Zap,
} from "lucide-react";
import IndustryTemplate, { type IndustryConfig } from "@/components/industries/IndustryTemplate";

const EVENT_MANAGEMENT_CONFIG: IndustryConfig = {
  badge: "Event Management",
  titleLead: "AI-Driven Bookings For",
  titleAccent: "Event Planners",
  subtitle:
    "Capture every event inquiry 24/7, automate client consultations, and turn every celebration into 5-star referrals.",
  heroImage: "/images/industry_section/education.jpg",
  heroImageAlt: "AI-powered event management inquiry assistant",
  heroStatLeft: { label: "Booking Conversion", value: "+42%" },
  heroStatRight: { value: "24/7", unit: "AI Desk", sub: "Instant inquiry replies", pill: "Zero missed leads" },
  heroSocialCount: "4.9★",
  problemsHeading: { lead: "Stop losing bookings when you're", accent: "on-site." },
  problemsIntro: "Three everyday bottlenecks solved automatically while you focus on running unforgettable events.",
  problems: [
    {
      icon: Phone,
      problem: "Missed Event Inquiries = Lost Bookings",
      description: "You're busy managing events, causing missed calls from potential clients trying to book your services.",
      solution: "Conversations AI answers every inquiry 24/7, provides event details, checks availability, and captures client requirements instantly.",
    },
    {
      icon: Star,
      problem: "Reviews Make or Break Your Reputation",
      description: "One negative review about an event mishap can cost you dozens of future bookings.",
      solution: "Reputation Management automates post-event review requests, monitors feedback, and helps you respond quickly to maintain trust.",
    },
    {
      icon: Calendar,
      problem: "Coordinating Events is Time-Consuming",
      description: "Managing client calls, vendor coordination, and venue bookings consumes hours that could be spent on event execution.",
      solution: "AI-powered system handles initial inquiries, schedules consultations, and captures event details automatically.",
    },
  ],
  benefitsHeading: { lead: "Built for event teams", accent: "of every size." },
  benefitsIntro: "Everything you need to capture leads, manage client expectations, and grow your reputation.",
  benefits: [
    { icon: PartyPopper, headline: "Built for Events", description: "Customized for event planners, venues, coordinators, and entertainment professionals." },
    { icon: Globe, headline: "Multilingual Support", description: "Communicate with clients in Hindi, English, Tamil, and more regional languages." },
    { icon: BarChart3, headline: "Event Insights", description: "Track inquiry sources, popular event types, booking conversion rates, and seasonal trends." },
    { icon: Zap, headline: "Quick Setup", description: "Go live in 24 hours with no technical expertise required." },
    { icon: DollarSign, headline: "Affordable Pricing", description: "Plans starting at ₹299/month—pay for itself with just one extra booking." },
    { icon: Handshake, headline: "Dedicated Support", description: "Our team helps customize the AI around your packages, venues, and calendar." },
  ],
  faqs: [
    {
      question: "How does the AI handle custom event quotes and packages?",
      answer: "It gathers event type, guest count, preferred dates, and budget upfront, shares your package ranges, and books a consultation directly on your calendar.",
    },
    {
      question: "Can it answer inquiries on WhatsApp as well as phone and web?",
      answer: "Yes. Every WhatsApp message, website chat, and phone call lands in one inbox with instant AI replies.",
    },
    {
      question: "How fast can we go live?",
      answer: "Most event planners and venues go live within 24 hours after a quick 20-minute onboarding call.",
    },
  ],
  ctaTitle: "Ready to book more events on autopilot?",
  ctaDescription: "Book a free 20-minute strategy call. We will show you how AiMT captures and qualifies every event inquiry 24/7.",
  ctaButtonText: "Get Started",
};

export default function EventManagementPage() {
  return <IndustryTemplate config={EVENT_MANAGEMENT_CONFIG} />;
}
