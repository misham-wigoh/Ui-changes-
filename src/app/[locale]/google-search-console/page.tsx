import type { Metadata } from "next";
import Link from "next/link";

// Dedicated "App home page" for the Google OAuth consent screen of
// "wigoh-credentials" (scope: webmasters.readonly). Google requires the app home
// page to (a) show the same app name as the consent screen and (b) explain the
// app's purpose relative to the requested scope. Set the consent screen
// "App home page" to https://aimarketingtechnology.com/google-search-console
export const metadata: Metadata = {
  title: "wigoh-credentials — Google Search Console Integration",
  description:
    "wigoh-credentials connects your Google Search Console account to provide consolidated search-performance reporting for your business.",
};

export default function GoogleSearchConsolePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#6c47ff]">
        Google Search Console Integration
      </p>
      <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
        wigoh-credentials
      </h1>
      <p className="mt-2 text-sm text-gray-500">
        Operated by AI Marketing Technology ·{" "}
        <a href="https://aimarketingtechnology.com" className="text-[#6c47ff] underline">
          aimarketingtechnology.com
        </a>
      </p>

      <p className="mt-6 text-lg leading-relaxed text-gray-700">
        wigoh-credentials connects your Google Search Console account to provide
        consolidated search-performance reporting for your business. After you
        grant access, we read your Search Console data so we can show your clicks,
        impressions, average position, and indexing insights in one place
        alongside the rest of your marketing performance.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">
          What data we access
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700">
          <li>
            <strong>Read-only Search Console data</strong> via the
            <code className="mx-1 rounded bg-gray-100 px-1.5 py-0.5 text-sm">
              webmasters.readonly
            </code>
            scope — the list of sites (properties) on your account and their
            search-analytics metrics.
          </li>
          <li>
            We do <strong>not</strong> modify, add, or delete anything in your
            Search Console account. Access is strictly read-only.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">How we use it</h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          The data is used solely to generate consolidated search-performance
          reports inside your AI Marketing Technology dashboard. We do not sell
          this data or use it for advertising.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">
          Limited Use disclosure
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          wigoh-credentials&apos; use and transfer of information received from
          Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6c47ff] underline"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </section>

      <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
        <Link href="/privacy-policy" className="text-[#6c47ff] underline">
          Privacy Policy
        </Link>
        <Link href="/terms-of-service" className="text-[#6c47ff] underline">
          Terms of Service
        </Link>
        <Link href="/contact#contact-form" className="text-[#6c47ff] underline">
          Contact us
        </Link>
      </div>
    </main>
  );
}
