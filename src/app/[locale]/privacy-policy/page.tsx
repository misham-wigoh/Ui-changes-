import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy - Ai Marketing Technology",
  description: "Learn how Ai Marketing Technology protects your privacy and handles your personal information.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-600">
              Last updated: September 2026
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 mb-6">
                Ai Marketing Technology, a brand operated by WIGOH LLC, a Delaware limited liability company, and its affiliate IND WIGOH TECHNOLOGIES PRIVATE LIMITED, a company incorporated in India, together with their subsidiaries and affiliates (together, "WIGOH", "Ai Marketing Technology", "we", "us", "our", or the "Company") is committed to protecting the privacy of individuals who visit our websites ("Websites"), individuals who access and/or use our software ("Platform and Solutions"), including our associated mobile applications owned and controlled by Ai Marketing Technology ("Mobile Apps"). This Privacy Policy describes Ai Marketing Technology privacy practices in relation to your access and use of the Platform and Solutions and the Mobile Apps (collectively, the "Services"), your use and access to our Websites and your choices regarding use, access, correction, and deletion of your personal information.
              </p>
              
              <p className="text-gray-700 mb-8">
                If you do not agree with these terms, do not access, or use the Services and Websites or any other aspect of Ai Marketing Technology business. By using our Services or our Website you agree to the terms of this Privacy Policy.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. THE INFORMATION WE COLLECT AND USE</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.1 Account Information</h3>
              <p className="text-gray-700 mb-4">
                When you request for more information about the Services, and in order to provide services we require you to provide account information such as: your name, email address, your company name and address, and telephone number ("Primary Information").
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.2 Information required to provide services</h3>
              <p className="text-gray-700 mb-4">
                To fulfill and execute business processes, we collect and use information (which may include personal information) on behalf of our customers. We require our customers to ensure that they have obtained all necessary authority and consent for us to process personal information on their behalf, in accordance with applicable privacy laws and to not provide us with any sensitive personal information, and to only provide us with information that is necessary to provide the services.
              </p>
              <p className="text-gray-700 mb-6">
                Except as described in this Privacy Policy, we do not collect or use personal information of our customers for any purpose other than to provide the platform and services (including support services) on behalf of our customers.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.3 When you visit our Websites</h3>
              <p className="text-gray-700 mb-4">
                When you visit our Websites, you are not required to register. However, we collect information about your browser type, Internet Protocol ("IP") address, geographical location, browser type, operating system, referral source, length of visit and pages viewed (collectively, "Navigational Information"). We use this Navigational Information to help us understand our Websites activity and to monitor and improve our Websites.
              </p>
              <p className="text-gray-700 mb-6">
                We use this Navigational Information alone or in combination with publicly available information to operate, enhance, improve, research, and analyze the usage trends and preferences of our Services to personalize your experience and to create new features and functionality.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.4 Use of the Services</h3>
              <p className="text-gray-700 mb-4">
                We may monitor use of the Platform and Services by our customers' employees or other authorized users in order to detect, investigate or prevent any actual or potential violation of our terms and conditions. We may also generate aggregated, non-identifiable data and use such information to monitor the performance, use and stability of the platform and to improve our products and services.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.5 Mobile Apps</h3>
              <p className="text-gray-700 mb-4">
                In addition to information we collect on our Websites and Services, when you use our Mobile Apps, we may also collect further information including your city location, device model and version, device identifier, OS version, and your subscription. We use mobile analytics software to better understand functionality of our Mobile Apps on your mobile device.
              </p>
              <p className="text-gray-700 mb-6">
                You may set your settings to receive push notifications and other access to your phone such as camera and contacts. Mobile Apps may transmit information to and from devices to provide the Mobile Application services.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">1.6 Payment Data</h3>
              <p className="text-gray-700 mb-6">
                We may collect data necessary to process your payment if you choose to make purchases, such as your payment instrument number and the security code associated with your payment instrument. All payment data is handled and stored by Stripe Inc. You may find their privacy notice link here: <a href="https://stripe.com/en-ca/privacy" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://stripe.com/en-ca/privacy</a>
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. DISCLOSURE TO THIRD-PARTY</h2>
              
              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.1 No Selling of Your Personal Data</h3>
              <p className="text-gray-700 mb-4">
                We do not disclose, trade, rent, sell or otherwise transfer personal information without consent, except as set out in this policy. We may transfer or disclose personal information as follows.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.2 Your Instruction</h3>
              <p className="text-gray-700 mb-4">
                We shall share, disclose, and update your Personal Data in accordance with your instructions, including any applicable Agreement, Terms of Conditions, and Terms of Use.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.3 Third-party Services/Marketplace Vendors</h3>
              <p className="text-gray-700 mb-4">
                When you access our Platform and Solutions, you shall have access and to purchase from third parties. For example, in our Marketplace, you can engage with third-party companies or individuals as service providers (called "Vendors") to process and support your business. When you enable a service or purchase a product with our third-party service providers or Vendors, we may share some of your Personal Data. These third parties are not owned or controlled by Ai Marketing Technology, and they have their own set of terms and conditions and privacy policies. Please refer to their privacy settings and notices of these third-party services.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.4 Third-party Service Providers</h3>
              <p className="text-gray-700 mb-4">
                In connection with our Websites and Platform and Services, we may transfer or otherwise make available, personal information to third parties who provide services to us or on our behalf. For example, we may employ third-party entities or individuals for website creation and development, hosting, maintenance, and support; virtual computing and storage services and so on. Our service providers may be located outside of the jurisdictions in which we operate, and may have access to, store or otherwise process personal information in the United States, Canada or other foreign jurisdictions. For more information about the way in which our service providers treat personal information, you may contact us as set out below.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.5 Merger/Acquisition</h3>
              <p className="text-gray-700 mb-4">
                If Ai Marketing Technology is engaged in a merger, acquisition, bankruptcy, dissolution, reorganization, financing, public offering of securities, sale of some or all of Ai Marketing Technology assets or stock, acquisition of some or all of our business, a similar transaction or proceeding, or steps in contemplation of such activities, some or all Personal Data may be shared or transferred, subject to standard confidentiality provisions.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.6 Anonymized Data</h3>
              <p className="text-gray-700 mb-4">
                We may disclose or use aggregated or anonymized Data for any purposes including research.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.7 To Comply With Laws</h3>
              <p className="text-gray-700 mb-4">
                We may be compelled to disclose personal information, which may include lawful access by Canadian, US or other foreign governmental authorities, courts or law enforcement agencies or any other organisation in the case of investigating a breach of an agreement or contravention of law or detecting, suppressing or preventing fraud or as otherwise required or permitted by applicable Canadian, US or other foreign law. Where such disclosure is required, we promptly notify our clients prior to complying with such requirements (to the extent we are not prohibited from doing so) and fully co-operate with our clients' instructions with respect to our response.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.8 Clearbit</h3>
              <p className="text-gray-700 mb-4">
                Some of the forms on the Websites make use of the third-party Clearbit at www.clearbit.com. This service is used to shorten our forms by attaching it to the email address field. When a visitor types in the email address it is sent to Clearbit which searches through its sources for any relevant information on the address. The information we obtain includes identifiers, professional or employment related information, education information, commercial information, visual information, internet activity information, user behavior data, and social media profiles. We use this information to update, expand, and analyze our records, identify new customers, and create more tailored advertising to provide services that may be of interest to you.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.9 YouTube</h3>
              <p className="text-gray-700 mb-4">
                Some of our Platforms and Services utilize the YouTube API Services, and you are agreeing to be bound by the YouTube Terms of Service (<a href="https://www.youtube.com/t/terms" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://www.youtube.com/t/terms</a>), Privacy Policy (<a href="http://www.google.com/policies/privacy" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">http://www.google.com/policies/privacy</a>), and API Services Terms of Service (<a href="https://developers.google.com/youtube/terms/api-services-terms-of-service" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://developers.google.com/youtube/terms/api-services-terms-of-service</a>) when engaging YouTube content and services through our Websites or Platform or Services. In order to delete any stored data visit <a href="https://security.google.com/settings/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://security.google.com/settings/</a>.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.10 Google</h3>
              <p className="text-gray-700 mb-6">
                When we use and transfer information received from Google APIs to any other app we will adhere to Google API Services User Data Policy, including the Limited Use requirements (<a href="https://developers.google.com/terms/api-services-user-data-policy" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://developers.google.com/terms/api-services-user-data-policy</a>). We take no responsibility for the content or privacy practices of any Third-Party Services. We encourage you to carefully review the privacy policies of any Third-Party Services you access.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.11 Intuit QuickBooks</h3>
              <p className="text-gray-700 mb-4">
                Our Platform and Services let you connect your Intuit QuickBooks Online account so that we can provide reporting, analytics, and related features. We access your QuickBooks data only after you authorize the connection through Intuit&apos;s secure authorization (OAuth) flow, and we act on your behalf as your service provider. The data we access may include accounting and financial information from your QuickBooks company, such as customers, vendors, invoices, payments, and transaction records, limited to what is necessary to provide the features you use.
              </p>
              <p className="text-gray-700 mb-4">
                We use QuickBooks data solely to provide and improve the Services you have requested. We do not sell QuickBooks data, and we do not use, transfer, or disclose it for advertising or for any purpose unrelated to providing the Services, except with your consent or as required by law. We may share QuickBooks data with the service providers described in this Privacy Policy (for example, hosting and infrastructure providers) strictly to operate the Services on your behalf.
              </p>
              <p className="text-gray-700 mb-4">
                QuickBooks data is encrypted in transit and at rest, and access is restricted to authorized personnel and systems that need it to operate the Services. You may disconnect your QuickBooks account at any time within the Services or by revoking access in your Intuit account settings. When you disconnect, we stop accessing new data; previously retrieved data is retained and deleted in accordance with the &quot;Retention of Personal Information&quot; section below, and you may request deletion by contacting us.
              </p>
              <p className="text-gray-700 mb-6">
                Your use of QuickBooks through the Services is also subject to Intuit&apos;s terms and privacy practices. You can review Intuit&apos;s privacy statement at <a href="https://www.intuit.com/privacy/statement/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://www.intuit.com/privacy/statement/</a>.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">2.12 Meta (Facebook, Instagram and WhatsApp)</h3>
              <p className="text-gray-700 mb-4">
                Our Platform and Services let you connect your Facebook Pages so that the leads people submit on your Facebook and Instagram lead ad forms reach your CRM. You can also share your WhatsApp Business account with us so that we send the first WhatsApp message to each new lead. We access this data only after you authorize the connection through Meta&apos;s login or sharing flow, and we act on your behalf as your service provider.
              </p>
              <p className="text-gray-700 mb-4">
                The data we receive includes the Facebook Pages you manage, the leads submitted on your lead ad forms (such as name, email address, phone number and the answers to your form questions), and the IDs of the ad, ad set, campaign and form that produced each lead. For WhatsApp, we read the phone numbers and approved message templates of the account you share, and we send your approved template from your own number to your new leads, only as you configure it in the Services.
              </p>
              <p className="text-gray-700 mb-4">
                We use this data solely to provide the Services you have requested. We do not sell it, and we do not use, transfer, or disclose it for advertising or for any purpose unrelated to providing the Services, except with your consent or as required by law. Our use of information received from Meta follows the Meta Platform Terms (<a href="https://developers.facebook.com/terms/" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://developers.facebook.com/terms/</a>) and the WhatsApp Business Terms of Service (<a href="https://www.whatsapp.com/legal/business-terms" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://www.whatsapp.com/legal/business-terms</a>).
              </p>
              <p className="text-gray-700 mb-6">
                You can disconnect Facebook or turn off WhatsApp messages at any time in the Services, remove our app from your Facebook account settings, or remove our access to your WhatsApp Business account in Meta Business Suite. When you disconnect, we stop receiving new data. To have the data we already hold deleted, follow the steps on our <Link href="/data-deletion" className="text-blue-600 hover:underline">Data Deletion</Link> page.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. NAVIGATIONAL INFORMATION</h2>
              <p className="text-gray-700 mb-4">
                Navigational information is defined as information about your browser type, Internet Protocol ("IP") address, geographical location, browser type, operating system, referral source, length of visit and pages viewed.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">3.1 Cookies</h3>
              <p className="text-gray-700 mb-4">
                Cookies are small text files sent by us to your computer or mobile device. Cookies are unique to your account or your browser. Cookies can be used to recognize you and your preferences when you visit our Websites or Services and give you a personalized experience in a faster and more secure way.
              </p>
              <p className="text-gray-700 mb-4">
                We use cookies and other ad technology such as Web beacons, pixels, and tag or in any combinations to compile information about your usage or our Websites or Services and give you a personalized experience in a faster and more secure way. They also help provide us a market more effectively to users, provide aggregated auditing, research, and reporting.
              </p>
              <p className="text-gray-700 mb-6">
                Session cookies are automatically deleted once the user closes the browser or Mobile App, whereas Persistent cookies last until you or your browser delete them, or until they expire. You may choose to disable this cookie feature in your browser. To learn how do this, please visit <a href="https://www.aboutcookies.org" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">www.aboutcookies.org</a> or <a href="https://www.allaboutcookies.org" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">www.allaboutcookies.org</a>.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">3.2 Links</h3>
              <p className="text-gray-700 mb-6">
                Our Websites and Platform and Services may contain links to other sites, services, boards, blogs and chatrooms. We are not responsible for the privacy practices of other sites. We recommend you read the privacy policies of other sites as we are not responsible for their privacy practices.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. ARTIFICIAL INTELLIGENCE</h2>
              <p className="text-gray-700 mb-4">
                As part of our services, we offer products, features and/or tools powered by artificial intelligence, machine learning or similar technologies (collectively "AI Products"). These tools are designed to enhance your experience and provide you with innovative solutions. The terms in this Privacy Policy govern your use of the AI products within our services.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">4.1 Use of AI Products</h3>
              <p className="text-gray-700 mb-4">
                We provide AI Products through third party services providers ('AI Service Providers"), Including but not limited to, OpenAI and Google Cloud AI. As outlined in the Privacy Policy, your input, output and personal information will be shared with, and processed by these AI Service Providers to enable your use of our AI Products for the purposes outlined in 'Information we Collect and Use'.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mb-3">4.2 How We Process Data Using AI</h3>
              <p className="text-gray-700 mb-6">
                All personal information processed using AI products is handled in line with this Privacy Policy and our agreements with third parties. This ensures high security and safeguards your personal information through the process.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. ACCESS TO PERSONAL INFORMATION</h2>
              <p className="text-gray-700 mb-4">
                Access and control over most Personal Data on our Websites and Platform and Services are readily available through the profile editing tools. Users may modify or delete any of their profile information at any time by logging into their account. Information shall be updated immediately.
              </p>
              <p className="text-gray-700 mb-4">
                If we receive a request from an individual to access or update personal information we have collected on behalf of a particular client while providing services, we will direct that individual to the relevant client. We will assist our clients wherever possible in responding to individual access requests.
              </p>
              <p className="text-gray-700 mb-6">
                You may have the right to access, update, rectify, and correct inaccuracies in your personal information in our custody or control, and the right to request data portability, cessation of dissemination, de-indexing and re-indexing and erasure (subject to limited exceptions prescribed by law) by submitting a request via our support services or as described on our <Link href="/data-deletion" className="text-blue-600 hover:underline">Data Deletion</Link> page. We may request certain personal information for the purposes of verifying your identity. Individuals who wish to deactivate their Services may do so. Deleted information may persist in backup copies for a reasonable period of time but shall not be generally available to members of the Services.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. SECURITY OF PERSONAL INFORMATION</h2>
              <p className="text-gray-700 mb-4">
                We understand that data security is a critical issue for our customers, and we are committed to safeguarding the personal information in our custody and under our control.
              </p>
              <p className="text-gray-700 mb-6">
                We have implemented reasonable administrative, technical and physical safeguards in an effort to protect against unauthorized access, use, modification and disclosure of personal information in our custody and control. Our service providers are given the information they need to perform their designated functions, and we do not authorize them to use or disclose personal information for their own marketing or other purposes.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. CHANGES AND NOTICES</h2>
              <p className="text-gray-700 mb-6">
                Ai Marketing Technology reserves the right to change this Privacy Policy from time to time, to comply with laws, regulation, our business practices, and industry standards including security. The revised policy will be posted on our websites, and we strongly encourage you to refer to this policy often, for the latest information about our personal information practices.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. RETENTION OF PERSONAL INFORMATION</h2>
              <p className="text-gray-700 mb-6">
                Ai Marketing Technology has personal information retention processes designed to retain personal information for no longer than necessary, for the purposes of providing services to our clients, with respect to the use of our Websites, for the purposes set out in this Privacy Policy or to otherwise meet legal requirements.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. CONTACT US</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions or comments about this Privacy Policy or our personal information practices, please contact:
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
                <p className="text-gray-700 mb-2">
                  IND WIGOH TECHNOLOGIES PRIVATE LIMITED (Ai Marketing Technology)
                </p>
                <p className="text-gray-700 mb-2">
                  2/6, Rajagopal Street, Kadaperi, Tambaram West, Chennai, Tamil Nadu 600045, India
                </p>
                <p className="text-gray-700">
                  <a href="mailto:contact@wigoh.ai" className="text-blue-600 hover:underline">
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
