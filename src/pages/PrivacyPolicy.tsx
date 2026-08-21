import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'


export default function PrivacyPolicy() {
  return (
    <PageContainer>
      <SEOHead
        title="Privacy Policy — DriveShala | How We Protect Your Data"
        description="Read DriveShala's privacy policy to understand how we collect, use, store, and protect your personal information. Your data security and privacy are our top priority."
        canonical="https://driveshala.com/privacy"
      />

      <Header />

      <main className="pt-32 sm:pt-36 lg:pt-40 pb-16 sm:pb-20 lg:pb-28">
        <div className="mx-auto max-w-[760px] px-5 sm:px-8">
          {/* Page Header */}
          <div className="mb-10 sm:mb-14">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-3">
              Legal
            </span>
            <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.03em] text-brand-dark">
              Privacy Policy
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15px] text-brand-muted">
              Effective Date: April 17, 2026 &middot; Last Updated: April 17, 2026
            </p>
          </div>

          {/* Content */}
          <article className="legal-content space-y-8 sm:space-y-10">
            
            <section>
              <p className="text-[15px] sm:text-[16px] text-brand-body leading-[1.8]">
                At DriveShala, safeguarding your personal information is fundamental to how we build and operate our platform. This Privacy Policy outlines the types of information we gather when you interact with our mobile application and website, the purposes for which that information is used, the measures we employ to keep it secure, and the choices available to you regarding your data. By accessing or using DriveShala, you acknowledge and agree to the practices described in this document.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                1. Information We Collect
              </h2>
              
              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                1.1 Information You Provide Directly
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-3">
                When you create an account, book a lesson, or interact with features within DriveShala, you may voluntarily provide information such as your full name, email address, phone number, date of birth, and preferred location. If you contact our support team, we may also retain records of that correspondence, including the content of your messages and any attachments.
              </p>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                1.2 Information Collected Automatically
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-3">
                Certain data is gathered automatically when you use our platform. This includes your device type and model, operating system version, unique device identifiers, IP address, browser type, general geographic location derived from your IP address, and interaction data such as pages viewed, features accessed, time spent within the application, and navigation paths. We may also collect crash reports and performance diagnostics to maintain and improve service reliability.
              </p>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                1.3 Location Information
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                With your explicit consent, DriveShala may access your precise geographic location to display driving schools and instructors in your vicinity. You may revoke location access at any time through your device settings. Disabling location services may limit certain features, such as proximity-based search results.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                2. How We Use Your Information
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                The information we collect serves specific, legitimate purposes directly related to delivering and improving the DriveShala experience:
              </p>
              <ul className="space-y-3 ml-0">
                {[
                  'Account creation, authentication, and profile management across your devices.',
                  'Facilitating the discovery, booking, scheduling, and management of driving lessons.',
                  'Delivering personalized content, relevant recommendations, and timely notifications related to your learning progress.',
                  'Processing payments securely when transactional features are introduced.',
                  'Communicating service updates, policy changes, and essential account-related information.',
                  'Analyzing aggregated usage patterns to improve platform performance, interface design, and overall user experience.',
                  'Detecting, investigating, and preventing fraudulent activity, unauthorized access, or misuse of the platform.',
                  'Meeting applicable legal obligations, regulatory requirements, and responding to lawful requests from authorities.',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start text-[15px] text-brand-body leading-[1.7]">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                3. How We Share Your Information
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                DriveShala does not sell, rent, or trade your personal information to third parties for their marketing purposes. We may share your data only under the following circumstances:
              </p>
              <ul className="space-y-3 ml-0">
                {[
                  'With driving schools and instructors you choose to connect with through the platform, limited to the information necessary to facilitate your booking and lesson coordination.',
                  'With trusted service providers who assist us in operating the platform, including cloud hosting, analytics, payment processing, and customer support — all bound by strict contractual confidentiality obligations.',
                  'When required by applicable law, regulation, legal process, or enforceable governmental request.',
                  'In connection with a merger, acquisition, restructuring, or sale of assets, where your information may be transferred as part of the business transition, subject to continued protection under this policy or a comparable one.',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start text-[15px] text-brand-body leading-[1.7]">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                4. Data Storage and Security
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                Your information is stored on secure servers managed by reputable cloud infrastructure providers. We implement a combination of technical and organizational safeguards designed to protect your data against unauthorized access, alteration, disclosure, or destruction.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                These measures include encryption of data in transit and at rest, regular security assessments, access controls limiting data exposure to authorized personnel, and automated monitoring for unusual activity. While no system connected to the internet can guarantee absolute security, we are committed to maintaining industry-standard protections and continuously improving our security posture.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                We retain your personal information only for as long as reasonably necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. When data is no longer required, it is securely deleted or anonymized.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                5. Your Rights and Choices
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                You maintain meaningful control over your personal information:
              </p>
              <ul className="space-y-3 ml-0">
                {[
                  'Access and review the personal data we hold about you by navigating to your account settings or contacting our support team.',
                  'Request corrections to any inaccurate or incomplete information in your profile.',
                  'Request deletion of your account and associated personal data, subject to any legal retention requirements.',
                  'Withdraw consent for optional data processing activities, such as location tracking or promotional communications, at any time.',
                  'Opt out of non-essential notifications through the application settings or by following the unsubscribe instructions included in our communications.',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 items-start text-[15px] text-brand-body leading-[1.7]">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[15px] text-brand-body leading-[1.8] mt-4">
                To exercise any of these rights, reach out to us at <a href="mailto:support@driveshala.com" className="text-brand-yellow hover:underline font-medium">support@driveshala.com</a>. We will respond to legitimate requests within a reasonable timeframe, typically within thirty calendar days.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                6. Cookies and Tracking Technologies
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                Our website may use cookies and similar tracking technologies to enhance your browsing experience, remember your preferences, and gather analytical data about how visitors interact with our pages. Cookies are small text files stored on your device by your browser.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                We use essential cookies required for the proper functioning of the website, as well as analytical cookies that help us understand visitor behavior in aggregate. You may control cookie preferences through your browser settings. Disabling certain cookies may affect the functionality of some website features.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                7. Third-Party Services and Links
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                DriveShala may contain links to external websites, services, or resources that are not operated or controlled by us. This Privacy Policy applies solely to information collected through the DriveShala platform. We encourage you to review the privacy policies of any third-party services you access through links on our platform, as their data handling practices may differ from ours.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                8. Children's Privacy
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                DriveShala is designed for individuals who meet the minimum legal age for driving education in their jurisdiction. We do not knowingly collect personal information from children under the age of thirteen. If we become aware that a child under thirteen has provided us with personal data without verified parental consent, we will take prompt steps to delete that information from our systems.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                9. Changes to This Policy
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                We may update this Privacy Policy periodically to reflect changes in our practices, legal requirements, or operational needs. When material changes are made, we will notify you through the application, via email, or by posting a prominent notice on our website prior to the changes taking effect. The "Last Updated" date at the top of this document indicates when the most recent revision was published.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                10. Contact Information
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                If you have questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact us:
              </p>
              <div className="bg-brand-surface rounded-xl border border-brand-border p-5 sm:p-6">
                <p className="text-[15px] font-semibold text-brand-dark mb-2">DriveShala</p>
                <p className="text-[14px] text-brand-body leading-[1.7]">
                  Email: <a href="mailto:support@driveshala.com" className="text-brand-yellow hover:underline">support@driveshala.com</a>
                </p>
              </div>
            </section>

          </article>
        </div>
      </main>

      <Footer />
    </PageContainer>
  )
}
