"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

export default function SharePostButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const shareUrl = (platform: "linkedin" | "x") => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(title);
    const target =
      platform === "linkedin"
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
        : `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
    window.open(target, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-[12.5px] font-medium text-ui-500">Share this post</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={copyLink}
          aria-label="Copy link"
          className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-ink text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          {copied ? <Check className="size-3.5" /> : <Link2 className="size-3.5" />}
        </button>
        <button
          type="button"
          onClick={() => shareUrl("linkedin")}
          aria-label="Share on LinkedIn"
          className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          in
        </button>
        <button
          type="button"
          onClick={() => shareUrl("x")}
          aria-label="Share on X"
          className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          𝕏
        </button>
      </div>
    </div>
  );
}
