import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Noto_Sans_Devanagari,
  Noto_Sans_Tamil,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SiteChrome from "@/components/SiteChrome";
import { notFound } from "next/navigation";
import Script from "next/script";
import {NextIntlClientProvider} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import ClerkProviders from "@/components/ClerkProviders";
import { routing } from "@/i18n/routing";

export const dynamic = 'force-dynamic'; // optional; depends on your data strategy
import {headers} from 'next/headers';

// The site uses two fonts: this sans for every heading and all body copy (see --font-sans in
// globals.css), and the italic serif below for the accent word in headings. Nothing else.
// Bricolage Grotesque is a variable font: weights 200 to 800, plus an optical-size axis, so large
// headlines get tighter, sharper shapes and small text gets sturdier ones, with no faux bold.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  display: 'swap',
});

// Hindi and Tamil pages: the Latin face has no glyphs for these scripts, so the browser falls
// through to these. Not preloaded; they download only when a page actually uses the script.
const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  display: 'swap',
  preload: false,
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  subsets: ["tamil"],
  display: 'swap',
  preload: false,
});

// Italic serif accent used on the last word of section headings.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});
export const metadata: Metadata = {
  title: "Ai Marketing Technology - Advanced AI-Powered Marketing Solutions",
  description:
    "Transform your business with cutting-edge AI marketing solutions. From conversational AI to local SEO, we provide comprehensive digital marketing tools for modern businesses.",
  keywords:
    "AI marketing, conversational AI, local SEO, reputation management, social marketing, digital marketing solutions",
  authors: [{ name: "Ai Marketing Technology" }],

  // 🔹 Favicon & app icons
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },

  // 🔹 Open Graph (for social media previews)
  openGraph: {
    type: "website",
    url: "https://www.aimarketingtechnology.com/",
    title: "Ai Marketing Technology - Advanced AI-Powered Marketing Solutions",
    description:
      "Transform your business with cutting-edge AI marketing solutions. From conversational AI to local SEO, we provide comprehensive digital marketing tools for modern businesses.",
    siteName: "Ai Marketing Technology",
    images: [
      {
        url: "https://www.aimarketingtechnology.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ai Marketing Technology Preview",
      },
    ],
  },

  // 🔹 Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Ai Marketing Technology - Advanced AI-Powered Marketing Solutions",
    description:
      "Transform your business with cutting-edge AI marketing solutions. From conversational AI to local SEO, we provide comprehensive digital marketing tools for modern businesses.",
    creator: "@wigohtech", // update with your handle if available
    images: ["https://www.aimarketingtechnology.com/og-image.jpg"],
  },

  // 🔹 Robots & indexing
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  // 🔹 Manifest (for PWA support)
  manifest: "/site.webmanifest",

  // 🔹 Theme & app settings
  applicationName: "Ai Marketing Technology",
  category: "marketing",
};

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>){
  const {locale} = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }
  setRequestLocale(locale);

  let messages;
  try {
    messages = (await import(`@/messages/${locale}.json`)).default;
  } catch {
    messages = (await import('@/messages/en.json')).default;
  }

  return (
    <ClerkProviders>
    <html lang={locale}>
        <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://cdn.apigateway.co" />
        <link rel="dns-prefetch" href="https://lottie.host" />

        {/* Fallbacks & platform icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0b1220" media="(prefers-color-scheme: dark)" />
      </head>
      <body
        className={`${bricolage.variable} ${notoDevanagari.variable} ${notoTamil.variable} ${instrumentSerif.variable} antialiased`}
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MKX25755"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        
        {/* Google Tag Manager - Deferred for better performance */}
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MKX25755');`,
          }}
        />

        {/* Google Ads - Deferred for better performance */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17648958053"
          strategy="lazyOnload"
        />
        <Script
          id="google-ads"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-17648958053');
            `,
          }}
        />

        {/* Webchat Widget - Lazy loaded */}
        <Script
          src="https://cdn.apigateway.co/webchat-client..prod/sdk.js"
          data-widget-id="9d64c14d-3cf7-11f0-88bb-327755242cb0"
          strategy="lazyOnload"
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SiteChrome
            header={<Header />}
            footer={
              <>
                <Footer />
                <WhatsAppButton />
              </>
            }
          >
            {children}
          </SiteChrome>
        </NextIntlClientProvider>
      </body>
    </html>
    </ClerkProviders>
  );
}
