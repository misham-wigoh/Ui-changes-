import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HIPAA Notice - Ai Marketing Technology",
  description:
    "Learn how Ai Marketing Technology handles Protected Health Information (PHI) under HIPAA.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function HipaaNoticePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              HIPAA Notice
            </h1>
            <p className="text-xl text-gray-600">
              Ai Marketing Technology
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 mb-6">
                Ai Marketing Technology, a brand operated by WIGOH LLC, a
                Delaware limited liability company (&quot;WIGOH&quot;,
                &quot;AiMT&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;)
                understands the importance of
                protecting sensitive health information. When providing digital
                marketing services to healthcare organizations and their
                partners, we recognize and respect the privacy and security
                requirements under the Health Insurance Portability and
                Accountability Act (&quot;HIPAA&quot;) of 1996.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Business Associate Commitment
              </h2>
              <p className="text-gray-700 mb-4">
                AiMT may act as a Business Associate under HIPAA when providing
                services that involve protected health information (PHI) on
                behalf of a healthcare provider or covered entity. PHI includes
                any individually identifiable health information, whether in
                electronic, paper, or oral form, that relates to a
                person&apos;s medical condition, treatments, or payment for
                healthcare.
              </p>
              <p className="text-gray-700 mb-2">We commit to:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                <li>
                  Safeguarding PHI in accordance with HIPAA standards.
                </li>
                <li>
                  Implementing administrative, physical, and technical
                  safeguards designed to protect PHI against unauthorized use or
                  disclosure.
                </li>
                <li>
                  Signing Business Associate Agreements (BAAs) with all eligible
                  healthcare clients and third-party service providers that
                  handle PHI on behalf of healthcare organizations. (A BAA is
                  required to ensure HIPAA-aligned protections are in place.)
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Data Collection &amp; Forms
              </h2>
              <p className="text-gray-700 mb-2">
                Our website and associated services may collect information from
                visitors or clients. However:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                <li>
                  We do not intentionally collect PHI via our public contact
                  forms.
                </li>
                <li>
                  If you share health-related details through a form or message,
                  please be aware that this may qualify as PHI under HIPAA.
                </li>
                <li>
                  To prevent inadvertent disclosure, do not include sensitive
                  medical information in general inquiry forms.
                </li>
                <li>
                  Where applicable, we will ensure secure, HIPAA-aligned
                  pathways for communication as part of a contracted engagement.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Use of Tools &amp; Tracking
              </h2>
              <p className="text-gray-700 mb-2">
                We only integrate analytics, advertising, communication, and CRM
                tools that meet HIPAA protections where PHI may be involved or
                where a BAA is required. If a marketing tool cannot provide a
                compliant environment or a signed BAA, we will:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                <li>Not pass PHI to that service, or</li>
                <li>
                  De-identify the data before use, as permitted under HIPAA
                  rules.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Chat &amp; Communication Disclaimer
              </h2>
              <p className="text-gray-700 mb-6">
                Chat, email, contact forms, and other online communication tools
                on this website are for general informational and marketing
                purposes only. They are not secure channels for transmitting PHI
                or sensitive health information unless specifically configured
                and agreed upon in writing as part of a HIPAA-covered
                engagement.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Training &amp; Internal Policies
              </h2>
              <p className="text-gray-700 mb-6">
                AiMT maintains internal policies, employee training, and
                security controls to protect the privacy and security of any PHI
                we are entrusted with while providing services under a Business
                Associate Agreement.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Contact Us
              </h2>
              <p className="text-gray-700 mb-4">
                If you have any questions or concerns regarding our HIPAA
                practices, please contact:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>Privacy Officer</strong>
                </p>
                <p className="text-gray-700 mb-2">
                  WIGOH LLC (Ai Marketing Technology)
                </p>
                <p className="text-gray-700 mb-2">
                  8 The Green, Suite B, Dover, DE 19901, USA
                </p>
                <p className="text-gray-700">
                  <a
                    href="mailto:contact@wigoh.ai"
                    className="text-blue-600 hover:underline"
                  >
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
