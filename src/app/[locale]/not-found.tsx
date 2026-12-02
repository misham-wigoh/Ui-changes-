import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found • Ai Marketing Technology",
  // NOTE: do not put viewport or themeColor here
};

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] grid place-items-center bg-gradient-to-br from-white via-gray-50 to-slate-100 px-6 py-16">
      <div className="max-w-xl text-center">
        <div
          aria-hidden
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50"
        >
          <span className="text-2xl">🔎</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Page not found
        </h1>
        <p className="mt-3 text-base md:text-lg text-gray-600">
          We looked everywhere but couldn’t find that page. It may have been moved,
          renamed, or no longer exists.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition"
          >
            Go to homepage
          </Link>
        </div>

        <div className="mt-8 text-xs text-gray-500">Error code: 404</div>

        {/* Helpful quick links (optional) */}
        <ul className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
          <li>
            <Link href="/products" className="text-blue-600 hover:underline">
              Products
            </Link>
          </li>
          <li>
            <Link href="/services" className="text-blue-600 hover:underline">
              Services
            </Link>
          </li>
          <li>
            <Link href="/pricing" className="text-blue-600 hover:underline">
              Pricing
            </Link>
          </li>
          <li>
            <a
              href="https://docs.businessapp.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Help Docs
            </a>
          </li>
        </ul>
      </div>
    </main>
  );
}
