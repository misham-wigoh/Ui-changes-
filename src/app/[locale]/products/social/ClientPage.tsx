"use client";

import { BarChart3, Calendar, Palette, Share2, Sparkles } from "lucide-react";
import ProductTemplate, { type ProductConfig } from "@/components/products/ProductTemplate";

const SOCIAL_CONFIG: ProductConfig = {
  hero: {
    tone: "violet",
    title: { a: "Make your brand", b1: "stand out", b2: "with an", c: "AI social team" },
    description: "AI that creates, schedules and optimises content across every platform, while keeping your brand voice.",
    primaryCta: "Get Started",
    photo: { src: "/images/services/creative-design-v2.jpg", alt: "A tablet showing a brand identity board", position: "40% 55%" },
    blog: { image: "/images/Social/social2.jpg", alt: "AI social media content", title: "See how it works", text: "Posts created, scheduled and measured in one place.", action: "How it works" },
    stats: [
      { value: "5", label: "Platforms in one dashboard" },
      { value: "2.4M", label: "Average reach" },
      { value: "+45%", label: "More conversions" },
    ],
    tiles: [
      { icon: Share2, tone: "amber" },
      { icon: Sparkles, tone: "violet" },
    ],
    feature: { title: "A social team that never sleeps", description: "Create, schedule and track every post from one place." },
  },

  showcase: {
    heading: { lead: "One social team,", accent: "four layers." },
    intro: "Each layer creates, schedules, protects your voice or measures, so posting never stalls.",
    tabs: [
      {
        tab: "Create",
        tone: "violet",
        heading: "AI writes platform-ready posts, captions and visuals from a short brief, using templates that match your brand.",
        big: "5",
        bigLabel: "platforms, one dashboard",
        cta: "Create content",
        icon: Sparkles,
        panelTag: "CREATE",
        panelStatus: "Drafted",
        panelTitle: "New post ready",
        rows: [
          { label: "Copy", value: "AI generated" },
          { label: "Visuals", value: "From templates" },
          { label: "Hashtags", value: "Suggested" },
        ],
      },
      {
        tab: "Schedule",
        tone: "sky",
        heading: "Smart scheduling posts at the times your audience is most engaged, across every connected account.",
        big: "+18%",
        bigLabel: "more engagement",
        cta: "Plan my week",
        icon: Calendar,
        panelTag: "SCHEDULE",
        panelStatus: "Queued",
        panelTitle: "Week planned",
        rows: [
          { label: "Accounts", value: "All in one view" },
          { label: "Timing", value: "Best time to post" },
          { label: "Queue", value: "Auto-publish" },
        ],
      },
      {
        tab: "Brand voice",
        tone: "amber",
        heading: "Every caption sounds like you, with consistent tone, colours and hashtags on every channel.",
        big: "1",
        bigLabel: "voice, every channel",
        cta: "Keep my brand",
        icon: Palette,
        panelTag: "BRAND",
        panelStatus: "On brand",
        panelTitle: "Voice check passed",
        rows: [
          { label: "Tone", value: "Matches your brand" },
          { label: "Templates", value: "Reusable" },
          { label: "Review", value: "Before it goes out" },
        ],
      },
      {
        tab: "Analyze",
        tone: "teal",
        heading: "Real-time performance tracking shows what reaches people and which posts turn into customers.",
        big: "+45%",
        bigLabel: "more conversions",
        cta: "See the numbers",
        icon: BarChart3,
        panelTag: "INSIGHT",
        panelStatus: "Updated",
        panelTitle: "Performance report",
        rows: [
          { label: "Reach", value: "2.4M, up 23%" },
          { label: "Clicks", value: "15.7K, up 31%" },
          { label: "Conversions", value: "892, up 45%" },
        ],
      },
    ],
  },

  stats: [
    { value: "2.4M", label: "Average reach across connected accounts, up 23%" },
    { value: "94.2K", label: "Engagements on AI-published content, up 18%" },
    { value: "15.7K", label: "Clicks driven back to your website, up 31%" },
    { value: "892", label: "Conversions from social posts, up 45%" },
  ],

  benefitsHeading: { lead: "Social tools that", accent: "grow your brand." },
  benefitsIntro: "Create, schedule and measure from one place, with the AI keeping every post on brand.",
  benefits: [
    { title: "AI-powered content generation for all platforms", description: "Create engaging content optimised for each social platform with recommendations from the AI.", image: "/images/Social/Social Marketing Image.jpg" },
    { title: "Automatic hashtag suggestions and optimisation", description: "Every post gets suggested hashtags so it can find its audience without extra research.", image: "/images/Social/social2.jpg" },
    { title: "Brand voice consistency across all channels", description: "Keep your tone, colours and message consistent on every account, however many you run.", image: "/images/Social/social3.jpg" },
    { title: "Visual content creation with templates", description: "Build on-brand graphics from templates in minutes instead of waiting on a designer.", image: "/images/Social/Social Marketing Image (1).jpg" },
    { title: "Smart scheduling based on your audience", description: "Posts go out when your followers are most active, across every connected account.", image: "/images/Social/Social Marketing.jpg" },
    { title: "Real-time content performance tracking", description: "Watch reach, engagement and conversions update as posts go out, and learn what to post more of.", image: "/images/Social/unnamed.jpg" },
  ],

  stepsHeading: { lead: "Start posting in", accent: "3 easy steps." },
  stepsIntro: "Connect your accounts and approve a style; the AI handles the rest.",
  steps: [
    { title: "Connect your accounts", description: "Link Facebook, Instagram, LinkedIn, X and TikTok in a few clicks.", icon: Share2 },
    { title: "Teach your brand voice", description: "Share your tone, colours and templates so every post looks and sounds like you.", icon: Palette },
    { title: "Approve and publish", description: "Review the week's posts, and they go out at the best times on their own.", icon: Calendar },
  ],

  ctaTitle: "Ready to put your social media on autopilot?",
  ctaDescription:
    "Book a free 20-minute strategy call. We will map out a content plan and show you how the AI keeps it running.",
  ctaButtonText: "Get Started",
};

export default function SocialPage() {
  return <ProductTemplate config={SOCIAL_CONFIG} />;
}
