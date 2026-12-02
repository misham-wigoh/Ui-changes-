"use client";

import { BarChart3, MapPin, Search, Shield } from "lucide-react";
import ProductTemplate, { type ProductConfig } from "@/components/products/ProductTemplate";

const LOCAL_SEO_CONFIG: ProductConfig = {
  hero: {
    tone: "blue",
    title: { a: "Dominate local", b1: "search", b2: "with AI", c: "Local SEO" },
    description: "AI that lists, fixes and monitors your business across 100+ directories, so customers nearby find you first.",
    primaryCta: "Get Started",
    demoVideo: "/images/local_seo/local-seo-video.mp4",
    photo: { src: "/images/services/website-services.jpg", alt: "A laptop showing a business website", position: "62% 62%" },
    blog: { image: "/images/local_seo/local-1.png", alt: "Local SEO dashboard", title: "See it in action", text: "Watch listings sync across 100+ directories.", action: "Watch demo" },
    stats: [
      { value: "100+", label: "Directories kept in sync" },
      { value: "400%", label: "More local visibility" },
      { value: "24/7", label: "Listing monitoring" },
    ],
    tiles: [
      { icon: MapPin, tone: "amber" },
      { icon: Search, tone: "violet" },
    ],
    feature: { title: "Local pack ready", description: "Directories, maps and rankings kept accurate for you." },
  },

  showcase: {
    heading: { lead: "One listing,", accent: "four layers." },
    intro: "Each layer gets you listed, keeps you accurate, lifts your ranking and shows what it earned.",
    tabs: [
      {
        tab: "Listings",
        tone: "sky",
        heading: "Your name, address and hours are published and kept in sync across 100+ directories, search engines and maps.",
        big: "100+",
        bigLabel: "directories synced",
        cta: "Get listed",
        icon: MapPin,
        panelTag: "LISTINGS",
        panelStatus: "Synced",
        panelTitle: "Business profile live",
        rows: [
          { label: "Directories", value: "100+ live" },
          { label: "Accuracy", value: "Consistent everywhere" },
          { label: "Updates", value: "One edit, all sites" },
        ],
      },
      {
        tab: "Duplicates",
        tone: "amber",
        heading: "AI finds and removes duplicate and conflicting listings that quietly pull your rankings down.",
        big: "24/7",
        bigLabel: "monitoring",
        cta: "Fix my listings",
        icon: Shield,
        panelTag: "CLEAN-UP",
        panelStatus: "Monitoring",
        panelTitle: "Duplicate removed",
        rows: [
          { label: "Scan", value: "Continuous" },
          { label: "Conflicts", value: "Auto-resolved" },
          { label: "Rankings", value: "Protected" },
        ],
      },
      {
        tab: "Local SEO",
        tone: "violet",
        heading: "Categories, keywords and local signals are tuned so you appear when nearby customers are ready to buy.",
        big: "400%",
        bigLabel: "more local visibility",
        cta: "Rank higher",
        icon: Search,
        panelTag: "RANKING",
        panelStatus: "Improving",
        panelTitle: "Map pack position",
        rows: [
          { label: "Keywords", value: "Local intent" },
          { label: "Categories", value: "Optimised" },
          { label: "Signals", value: "Reviews and posts" },
        ],
      },
      {
        tab: "Insights",
        tone: "teal",
        heading: "Track rankings and competitors across every location, and see which listings bring the calls and visits.",
        big: "88%",
        bigLabel: "of local searches lead to a call or visit",
        cta: "See the dashboard",
        icon: BarChart3,
        panelTag: "INSIGHT",
        panelStatus: "Updated",
        panelTitle: "Competitor report",
        rows: [
          { label: "Locations", value: "One view" },
          { label: "Competitors", value: "Tracked" },
          { label: "Reports", value: "Weekly" },
        ],
      },
    ],
  },

  stats: [
    { value: "400%", label: "Increase in local search visibility for businesses using the platform" },
    { value: "89%", label: "Of consumers use online directories to find local businesses" },
    { value: "72%", label: "Of consumers visit a store within 5 miles after a local search" },
    { value: "88%", label: "Of local searches lead to a call or visit within 24 hours" },
  ],

  benefitsHeading: { lead: "Local search tools that", accent: "work together." },
  benefitsIntro: "Everything you need to be found, kept accurate and ranked, managed from one dashboard.",
  benefits: [
    { title: "Maximise your local search presence across 100+ directories", description: "Our AI submits and maintains your business information across all major directories, search engines and local platforms for maximum visibility.", image: "/images/local_seo/local-ai.jpg" },
    { title: "Real-time monitoring and instant duplicate removal", description: "Continuously monitor your listings for changes, duplicates and inconsistencies. The AI fixes issues straight away to protect your rankings.", image: "/images/local_seo/local-ai2.jpg" },
    { title: "Local SEO optimisation that drives foot traffic", description: "Optimise your listings with the right keywords, categories and local signals to attract customers who are ready to buy nearby.", image: "/images/local_seo/local-ai3.jpg" },
    { title: "Comprehensive analytics and competitor insights", description: "Track your local search performance, watch competitors and get clear actions to improve your local marketing.", image: "/images/local_seo/local2.png" },
    { title: "Automated review management integration", description: "Connect with review management to lift your ratings and respond to customers across every platform.", image: "/images/local_seo/local-1.png" },
    { title: "Multi-location management made simple", description: "Manage hundreds of locations from one dashboard with bulk updates, location-level optimisation and franchise-friendly tools.", image: "/images/local_seo/local5.jpg" },
  ],

  stepsHeading: { lead: "Get found in", accent: "3 easy steps." },
  stepsIntro: "We do the setup; you approve your business details and watch the rankings climb.",
  steps: [
    { title: "Connect your business", description: "Share your name, address, hours and categories once. We check what is live today.", icon: MapPin },
    { title: "AI lists and cleans", description: "Your details are published to 100+ directories while duplicates are found and removed.", icon: Shield },
    { title: "Rank and grow", description: "Keywords and local signals are tuned, and a weekly report shows the calls and visits you earned.", icon: BarChart3 },
  ],

  ctaTitle: "Ready to dominate local search?",
  ctaDescription:
    "Book a free 20-minute strategy call. We will review your listings and show you where customers are slipping past you.",
  ctaButtonText: "Get Started",
};

export default function LocalSEOPage() {
  return <ProductTemplate config={LOCAL_SEO_CONFIG} />;
}
