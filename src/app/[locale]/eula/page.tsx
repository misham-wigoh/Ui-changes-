import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "End User License Agreement - Ai Marketing Technology",
  description:
    "End User License Agreement governing use of Ai Marketing Technology software, including connections to third-party services such as Intuit QuickBooks.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function EulaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              End User License Agreement
            </h1>
            <p className="text-xl text-gray-600">Last updated: June 2026</p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8">
                <p className="text-gray-800 font-medium">
                  THIS END USER LICENSE AGREEMENT (THE &quot;EULA&quot; OR
                  &quot;AGREEMENT&quot;) IS A LEGAL AGREEMENT BETWEEN YOU
                  (&quot;YOU&quot;, &quot;YOUR&quot;, OR &quot;USER&quot;) AND WIGOH
                  LLC, A DELAWARE LIMITED LIABILITY COMPANY, OPERATING THE BRAND
                  AI MARKETING TECHNOLOGY (&quot;WIGOH&quot;, &quot;AI MARKETING
                  TECHNOLOGY&quot;, &quot;WE&quot;, &quot;US&quot;, OR
                  &quot;OUR&quot;). BY INSTALLING,
                  ACCESSING, CONNECTING A THIRD-PARTY ACCOUNT TO, OR OTHERWISE
                  USING OUR SOFTWARE AND SERVICES (THE &quot;SOFTWARE&quot;), YOU
                  AGREE TO BE BOUND BY THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT
                  USE THE SOFTWARE.
                </p>
              </div>

              <p className="text-gray-700 mb-8">
                If you are entering into this Agreement on behalf of a company or
                other legal entity, you represent that you have the authority to
                bind that entity to this Agreement, in which case &quot;You&quot;
                or &quot;Your&quot; refers to that entity. This Agreement
                incorporates by reference our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-blue-600 hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/terms-of-service"
                  className="text-blue-600 hover:underline"
                >
                  Terms of Service
                </Link>
                . In the event of a conflict regarding your use of the Software,
                this Agreement governs.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                1. LICENSE GRANT
              </h2>
              <p className="text-gray-700 mb-6">
                Subject to your continued compliance with this Agreement, Ai
                Marketing Technology grants you a limited, non-exclusive,
                non-transferable, non-sublicensable, and revocable license to
                access and use the Software solely for your internal business
                purposes. We reserve all rights not expressly granted to you.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                2. THIRD-PARTY SERVICES AND INTUIT QUICKBOOKS
              </h2>
              <p className="text-gray-700 mb-4">
                The Software lets you connect and authorize access to third-party
                services and accounts, including Intuit QuickBooks Online
                (&quot;Intuit Services&quot;). When you connect a third-party
                account, you authorize Ai Marketing Technology to access,
                retrieve, store, and process data from that account on your behalf
                in order to provide the Software&apos;s features (such as
                reporting and analytics).
              </p>
              <p className="text-gray-700 mb-4">
                You represent and warrant that you are the owner of, or are
                otherwise authorized to grant access to, any account you connect,
                and that doing so does not violate any agreement between you and
                the relevant provider. Your use of Intuit Services through the
                Software is also governed by Intuit&apos;s own terms and policies,
                and your data is handled by Intuit in accordance with Intuit&apos;s
                privacy practices. Ai Marketing Technology is not responsible for
                the practices, availability, or content of any third-party service.
              </p>
              <p className="text-gray-700 mb-6">
                You may disconnect a connected account at any time, either within
                the Software or directly through the third-party provider (for
                example, by revoking access in your Intuit account settings).
                Disconnecting stops further data access; our handling of
                previously retrieved data is described in our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-blue-600 hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. RESTRICTIONS
              </h2>
              <p className="text-gray-700 mb-4">
                You agree that you will not, and will not permit any third party
                to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
                <li>
                  copy, modify, translate, or create derivative works of the
                  Software;
                </li>
                <li>
                  reverse engineer, decompile, or attempt to derive the source
                  code of the Software, except to the extent permitted by law;
                </li>
                <li>
                  rent, lease, sell, sublicense, distribute, or otherwise make the
                  Software available to any third party;
                </li>
                <li>
                  circumvent or disable any security, usage, or access controls;
                </li>
                <li>
                  use the Software to store or transmit unlawful, infringing, or
                  malicious material, or in violation of any applicable law or
                  third-party rights, including the terms of any connected service.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. YOUR DATA AND ACCOUNT RESPONSIBILITIES
              </h2>
              <p className="text-gray-700 mb-6">
                You are responsible for maintaining the confidentiality of your
                account credentials and for all activity that occurs under your
                account. You retain all rights in the data you or your connected
                accounts provide to the Software (&quot;Your Data&quot;). You grant
                us the rights necessary to host, process, and use Your Data solely
                to provide and improve the Software, as further described in our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-blue-600 hover:underline"
                >
                  Privacy Policy
                </Link>
                . We do not sell Your Data.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. INTELLECTUAL PROPERTY
              </h2>
              <p className="text-gray-700 mb-6">
                The Software, including all related intellectual property rights,
                is and remains the exclusive property of Ai Marketing Technology
                and its licensors. This Agreement does not transfer to you any
                ownership of, or rights in, the Software other than the limited
                license expressly granted above.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                6. DISCLAIMER OF WARRANTIES
              </h2>
              <p className="text-gray-700 mb-6">
                THE SOFTWARE IS PROVIDED &quot;AS IS&quot; AND &quot;AS
                AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS,
                IMPLIED, OR STATUTORY, INCLUDING WITHOUT LIMITATION THE IMPLIED
                WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE,
                AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SOFTWARE WILL BE
                UNINTERRUPTED, ERROR-FREE, OR THAT DATA RETRIEVED FROM THIRD-PARTY
                SERVICES WILL BE ACCURATE OR COMPLETE.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. LIMITATION OF LIABILITY
              </h2>
              <p className="text-gray-700 mb-6">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT WILL AI
                MARKETING TECHNOLOGY BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
                SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF
                PROFITS, REVENUE, OR DATA, ARISING OUT OF OR RELATED TO YOUR USE OF
                THE SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
                OUR TOTAL AGGREGATE LIABILITY UNDER THIS AGREEMENT WILL NOT EXCEED
                THE AMOUNTS YOU PAID TO US FOR THE SOFTWARE IN THE TWELVE (12)
                MONTHS PRECEDING THE EVENT GIVING RISE TO THE CLAIM.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. TERM AND TERMINATION
              </h2>
              <p className="text-gray-700 mb-6">
                This Agreement applies for as long as you use the Software. We may
                suspend or terminate your access if you breach this Agreement. Upon
                termination, the license granted to you ends and you must stop
                using the Software. Sections that by their nature should survive
                termination (including ownership, disclaimers, limitations of
                liability, and governing law) will survive.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. CHANGES TO THIS AGREEMENT
              </h2>
              <p className="text-gray-700 mb-6">
                We may update this Agreement from time to time to reflect changes
                to the Software or for legal, regulatory, or security reasons. The
                revised Agreement will be posted on this page with an updated
                &quot;Last updated&quot; date. Your continued use of the Software
                after changes become effective constitutes acceptance of the
                revised Agreement.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                10. GOVERNING LAW
              </h2>
              <p className="text-gray-700 mb-6">
                This Agreement is governed by the laws applicable to Ai Marketing
                Technology&apos;s principal place of business, without regard to
                its conflict-of-laws provisions, except where superseded by
                mandatory local law.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                11. CONTACT US
              </h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about this Agreement, please contact:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>WIGOH LLC</strong> (Ai Marketing Technology)
                </p>
                <p className="text-gray-700 mb-2">
                  8 The Green, Suite B, Dover, DE 19901, USA
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>IND WIGOH TECHNOLOGIES PRIVATE LIMITED</strong> (Ai Marketing Technology)
                </p>
                <p className="text-gray-700 mb-2">
                  2/6, Rajagopal Street, Kadaperi, Tambaram West, Chennai, Tamil Nadu 600045, India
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
