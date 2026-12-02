import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Data Deletion - Ai Marketing Technology",
  description:
    "How to disconnect Facebook and WhatsApp from Ai Marketing Technology and ask us to delete your data.",
  robots: {
    index: true,
    follow: true,
  },
};

const linkClass = "text-blue-600 hover:underline";

export default function DataDeletionPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Data Deletion Instructions
            </h1>
            <p className="text-xl text-gray-600">Last updated: September 2026</p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 mb-8">
                Ai Marketing Technology, a brand operated by WIGOH LLC and its affiliate IND WIGOH TECHNOLOGIES PRIVATE LIMITED, lets businesses connect their Facebook Pages
                and WhatsApp Business accounts to our Services. This page explains how to stop that access and how to
                ask us to delete the data we hold. Our{" "}
                <Link href="/privacy-policy" className={linkClass}>
                  Privacy Policy
                </Link>{" "}
                describes what we collect and why.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. STOP ACCESS TO YOUR ACCOUNTS</h2>
              <p className="text-gray-700 mb-4">
                Any of these steps stops us from receiving new data straight away.
              </p>
              <ol className="list-decimal pl-6 text-gray-700 mb-6 space-y-2">
                <li>
                  <strong>In our dashboard:</strong> open Connections, select Facebook Lead Ads, and click Disconnect.
                  This unsubscribes your Pages from lead notifications. To stop WhatsApp messages, turn off
                  &quot;Send to new leads&quot; in the WhatsApp settings on the same page.
                </li>
                <li>
                  <strong>In Facebook:</strong> go to Settings and privacy, Settings, Business integrations, select our
                  app, and click Remove.
                </li>
                <li>
                  <strong>In Meta Business Suite:</strong> go to Business settings, Accounts, WhatsApp accounts, select
                  your account, open Partners, and remove Ai Marketing Technology.
                </li>
              </ol>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. ASK US TO DELETE YOUR DATA</h2>
              <p className="text-gray-700 mb-4">
                To delete the lead data, Page details and WhatsApp message records we hold for your business, email{" "}
                <a href="mailto:contact@wigoh.ai?subject=Data%20deletion%20request" className={linkClass}>
                  contact@wigoh.ai
                </a>{" "}
                from the email address on your account, with the subject &quot;Data deletion request&quot;. Include
                your business name and the Facebook Pages or WhatsApp number concerned.
              </p>
              <p className="text-gray-700 mb-6">
                We may ask you to confirm your identity. We then delete the data and confirm by email. Deleted data
                may remain in backup copies for a limited time, as described in our Privacy Policy, but it is not used
                and is not available in the Services.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. IF YOU SUBMITTED A LEAD FORM</h2>
              <p className="text-gray-700 mb-6">
                If you filled in a Facebook or Instagram lead ad form, or received a WhatsApp message, from a business
                that uses our Services, we process your details on that business&apos;s behalf. Please contact that
                business first to access or delete your data. You can also email{" "}
                <a href="mailto:contact@wigoh.ai?subject=Data%20deletion%20request" className={linkClass}>
                  contact@wigoh.ai
                </a>{" "}
                with the business name and your phone number or email, and we will help that business respond. To
                stop WhatsApp messages from that business, reply STOP or block the number in WhatsApp.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. CONTACT US</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>Privacy Officer</strong>
                </p>
                <p className="text-gray-700 mb-2">WIGOH LLC (Ai Marketing Technology)</p>
                <p className="text-gray-700 mb-2">8 The Green, Suite B, Dover, DE 19901, USA</p>
                <p className="text-gray-700 mb-2">IND WIGOH TECHNOLOGIES PRIVATE LIMITED (Ai Marketing Technology)</p>
                <p className="text-gray-700 mb-2">2/6, Rajagopal Street, Kadaperi, Tambaram West, Chennai, Tamil Nadu 600045, India</p>
                <p className="text-gray-700">
                  <a href="mailto:contact@wigoh.ai" className={linkClass}>
                    contact@wigoh.ai
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
