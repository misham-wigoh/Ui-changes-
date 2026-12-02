import type { Metadata } from "next";
import ProductsPageClient from "@/components/products/ProductsPageClient";

export const metadata: Metadata = {
  title: "AI Marketing Products | AI Marketing Technology",
  description:
    "Local SEO, reviews, social, email, conversations and a free CRM, working together so your business grows while you run it.",
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
