"use client";

import { Eye, MessageSquare, Share2, Star } from "lucide-react";
import ProductTemplate, { type ProductConfig } from "@/components/products/ProductTemplate";

const REVIEWS_CONFIG: ProductConfig = {
  hero: {
    tone: "amber",
    title: { a: "Turn your", b1: "reputation", b2: "into", c: "revenue with AI" },
    description: "Collect more five-star reviews, answer every one in your brand voice, and watch 25+ review sites from one dashboard.",
    primaryCta: "Get Started",
    demoVideo: "/images/reviews/RepMan-Video-compressed.mp4",
    photo: { src: "/images/services/ai-products-v3.jpg", alt: "A tablet showing a 5.0 customer rating", position: "30% 62%" },
    blog: { image: "/images/reviews/review-f2.png", alt: "Review management dashboard", title: "See it in action", text: "Watch the AI reply to reviews in your voice.", action: "Watch demo" },
    stats: [
      { value: "128%", label: "More positive reviews" },
      { value: "75%", label: "Faster review replies" },
      { value: "25+", label: "Review sites monitored" },
    ],
    tiles: [
      { icon: Star, tone: "amber" },
      { icon: MessageSquare, tone: "violet" },
    ],
    feature: { title: "Reputation, on autopilot", description: "Ask, watch and reply across every review site." },
  },

  showcase: {
    heading: { lead: "One reputation,", accent: "four layers." },
    intro: "Each layer asks, watches, answers or shares, so every happy customer becomes visible proof.",
    tabs: [
      {
        tab: "Generate",
        tone: "amber",
        heading: "AI-powered review campaigns ask happy customers at the right moment, so more people leave you five stars.",
        big: "128%",
        bigLabel: "more positive reviews",
        cta: "Get more reviews",
        icon: Star,
        panelTag: "REQUESTS",
        panelStatus: "Sending",
        panelTitle: "Review request sent",
        rows: [
          { label: "Channel", value: "SMS and email" },
          { label: "Timing", value: "After the visit" },
          { label: "Link", value: "Straight to Google" },
        ],
      },
      {
        tab: "Monitor",
        tone: "sky",
        heading: "Watch Google, Yelp, Facebook and 20+ other review sites from one dashboard, with instant alerts.",
        big: "25+",
        bigLabel: "review sites in one place",
        cta: "See the dashboard",
        icon: Eye,
        panelTag: "MONITOR",
        panelStatus: "Live",
        panelTitle: "New review alert",
        rows: [
          { label: "Sources", value: "25+ sites" },
          { label: "Alerts", value: "Instant" },
          { label: "Sentiment", value: "Scored" },
        ],
      },
      {
        tab: "Respond",
        tone: "violet",
        heading: "AI drafts replies in your brand voice and in the reviewer's language, ready to approve or to send on its own.",
        big: "75%",
        bigLabel: "faster replies",
        cta: "Reply with AI",
        icon: MessageSquare,
        panelTag: "REPLY",
        panelStatus: "Drafted",
        panelTitle: "Reply in your voice",
        rows: [
          { label: "Tone", value: "Your brand" },
          { label: "Languages", value: "Multiple" },
          { label: "Approval", value: "One click" },
        ],
      },
      {
        tab: "Amplify",
        tone: "teal",
        heading: "Turn your best reviews into social posts and website proof, so good feedback keeps working for you.",
        big: "71%",
        bigLabel: "more trust when you reply",
        cta: "Amplify reviews",
        icon: Share2,
        panelTag: "SHARE",
        panelStatus: "Ready",
        panelTitle: "Review turned into a post",
        rows: [
          { label: "Format", value: "Social post" },
          { label: "Branding", value: "Automatic" },
          { label: "Publish", value: "Scheduled" },
        ],
      },
    ],
  },

  stats: [
    { value: "128%", label: "Average increase in positive reviews for businesses using the platform" },
    { value: "75%", label: "Faster response to negative reviews with AI automation" },
    { value: "87%", label: "Of customers read online reviews before visiting a business" },
    { value: "71%", label: "Increase in customer trust when a business responds to reviews" },
  ],

  benefitsHeading: { lead: "Reputation tools that", accent: "earn trust." },
  benefitsIntro: "From the first request to the final reply, every step of managing your reviews is covered.",
  benefits: [
    { title: "Generate more reviews, rank higher on Google", description: "AI-powered review campaigns help you collect more positive reviews, improving your local rankings and attracting more customers.", image: "/images/reviews/review-f1.png" },
    { title: "Monitor 25+ review sites from a single dashboard", description: "Keep track of Google, Yelp, Facebook and 20+ other platforms, and get instant notifications when a new review is posted.", image: "/images/reviews/review-f2.png" },
    { title: "Looks like your brand in every language", description: "The AI learns your brand voice and replies to reviews in multiple languages while keeping your tone and personality.", image: "/images/reviews/review-f3.png" },
    { title: "Get reviews that improve your ranking and traffic", description: "Reviews are one of the top ranking factors for local search. Collect them systematically to boost your visibility.", image: "/images/reviews/reviews-f4.png" },
    { title: "Turn reviews into social posts to maximise ROI", description: "Automatically turn your best reviews into engaging social content that amplifies positive feedback across channels.", image: "/images/reviews/reviews-f5.png" },
    { title: "Maximise your reputation score across locations", description: "For multi-location businesses, the AI keeps reputation management consistent across every location with central oversight.", image: "/images/reviews/reviews-f6.png" },
  ],

  stepsHeading: { lead: "Grow your reputation in", accent: "3 easy steps." },
  stepsIntro: "We connect your profiles; you approve the tone and let the reviews roll in.",
  steps: [
    { title: "Connect your profiles", description: "Link Google, Yelp, Facebook and the rest of your review sites in a few minutes.", icon: Eye },
    { title: "Set your brand voice", description: "Choose how replies should sound, and when the AI can answer by itself.", icon: MessageSquare },
    { title: "Collect and respond", description: "Review requests go out after every visit, and each new review gets an answer.", icon: Star },
  ],

  ctaTitle: "Ready to turn reviews into revenue?",
  ctaDescription:
    "Book a free 20-minute strategy call. We will look at your current reviews and show you how to earn more five-star ones.",
  ctaButtonText: "Get Started",
};

export default function ReviewsPage() {
  return <ProductTemplate config={REVIEWS_CONFIG} />;
}
