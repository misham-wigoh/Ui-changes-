"use client";

import {
  BarChart3,
  Calendar,
  DollarSign,
  Globe,
  Handshake,
  Phone,
  Scissors,
  Star,
  Zap,
} from "lucide-react";
import IndustryTemplate, { type IndustryConfig } from "@/components/industries/IndustryTemplate";

const SALON_SPAS_CONFIG: IndustryConfig = {
  badge: "Salons & Spas",
  titleLead: "Keep Every Chair Booked",
  titleAccent: "With Beauty AI",
  subtitle:
    "Answer booking calls while you're with clients, cut no-shows by 40%, and grow 5-star reviews automatically.",
  heroImage: "/images/industry_section/salon.jpg",
  heroImageAlt: "AI salon and spa appointment booking assistant",
  heroStatLeft: { label: "Fewer No-Shows", value: "-40%" },
  heroStatRight: { value: "24/7", unit: "Bookings", sub: "Auto-scheduled", pill: "Full chairs" },
  heroSocialCount: "1.9k",
  problemsHeading: { lead: "Focus on your clients,", accent: "not the front desk." },
  problemsIntro: "Every call, WhatsApp message, and review handled while your stylists are busy.",
  problems: [
    {
      icon: Phone,
      problem: "Missed Bookings = Lost Revenue",
      description: "Your front desk is busy with walk-ins, causing missed calls from new clients trying to book appointments.",
      solution: "Conversations AI answers every call 24/7, books appointments instantly, and captures client details—even during peak hours or after closing.",
    },
    {
      icon: Star,
      problem: "Inconsistent Online Reputation",
      description: "Bad reviews on Google and Facebook hurt your salon's image, but you don't have time to request and manage reviews.",
      solution: "Reputation Management automates review requests via SMS, monitors feedback in real-time, and helps you respond quickly to maintain a 5-star reputation.",
    },
    {
      icon: Calendar,
      problem: "No-Shows Waste Your Time",
      description: "Clients forget appointments, leaving stylists idle and revenue on the table.",
      solution: "AI-powered reminder system sends automated SMS/WhatsApp reminders, reducing no-shows by 40% and keeping your schedule full.",
    },
  ],
  benefitsHeading: { lead: "Built for salons,", accent: "spas & studios." },
  benefitsIntro: "Designed for beauty professionals who want fuller calendars and loyal repeat clients.",
  benefits: [
    { icon: Scissors, headline: "Built for Beauty", description: "Customized for salons, spas, barbershops, and beauty professionals with service-specific features." },
    { icon: Globe, headline: "Multilingual Support", description: "Communicate with clients in Hindi, English, Tamil, and more regional languages." },
    { icon: BarChart3, headline: "Client Insights", description: "Track peak booking times, popular services, and client retention trends." },
    { icon: Zap, headline: "Quick Setup", description: "Go live in 24 hours—no technical skills or IT support required." },
    { icon: DollarSign, headline: "Affordable Pricing", description: "Plans starting at ₹299/month—cheaper than hiring a receptionist." },
    { icon: Handshake, headline: "Dedicated Support", description: "Our team sets up your service menu, stylists' schedules, and automated reminders." },
  ],
  faqs: [
    {
      question: "Can clients book specific stylists or treatments?",
      answer: "Yes. The AI checks your service menu and stylist availability to book the exact slot your client wants.",
    },
    {
      question: "How do automated reminders work?",
      answer: "Clients get friendly SMS and WhatsApp reminders before their appointment, cutting no-shows by up to 40%.",
    },
    {
      question: "Can we send seasonal offers to past clients?",
      answer: "Yes. Your CRM segments past visitors so you can send one-click SMS or email promotions during slower weeks.",
    },
  ],
  ctaTitle: "Ready to keep every chair booked?",
  ctaDescription: "Book a free 20-minute strategy call. We will show you how AiMT automates salon bookings and reviews.",
  ctaButtonText: "Get Started",
};

export default function SalonSpasPage() {
  return <IndustryTemplate config={SALON_SPAS_CONFIG} />;
}
