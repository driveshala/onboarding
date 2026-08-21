import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'


export default function TermsOfService() {
  return (
    <PageContainer>
      <SEOHead
        title="Terms of Service — DriveShala | Usage Guidelines and Policies"
        description="Review the Terms of Service for DriveShala. Understand the rules, responsibilities, and guidelines governing your use of our platform for discovering and booking driving lessons."
        canonical="https://driveshala.com/terms"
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
              Terms of Service
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15px] text-brand-muted">
              Effective Date: April 17, 2026 &middot; Last Updated: April 17, 2026
            </p>
          </div>

          {/* Content */}
          <article className="legal-content space-y-8 sm:space-y-10">

            <section>
              <p className="text-[15px] sm:text-[16px] text-brand-body leading-[1.8]">
                These Terms of Service establish the agreement between you and DriveShala governing your access to and use of the DriveShala mobile application, website, and all related services. By creating an account, downloading the application, or accessing any part of the platform, you confirm that you have read, understood, and agree to be bound by these terms in their entirety. If you do not agree with any provision of these terms, you should refrain from using the platform.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                1. About DriveShala
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                DriveShala operates as a technology platform that connects individuals seeking driving education with verified driving schools and licensed instructors. Our role is to facilitate discovery, booking, scheduling, and communication between learners and education providers. DriveShala does not itself provide driving instruction, issue licenses, or certify driving competency. The driving schools and instructors accessible through our platform are independent entities responsible for the quality and delivery of their own services.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                2. Eligibility and Account Registration
              </h2>
              
              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                2.1 Age Requirement
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-3">
                You must meet the minimum legal age for driving education in your jurisdiction to create an account and use DriveShala. In most regions within India, this is a minimum of sixteen years for learner permit eligibility. If you are under the age of eighteen, you represent that you have obtained consent from a parent or legal guardian to use this platform.
              </p>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                2.2 Account Accuracy
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-3">
                You agree to provide accurate, current, and complete information during the registration process and to update this information promptly if it changes. Each account is intended for a single individual, and you are responsible for maintaining the confidentiality of your login credentials. Any activity occurring under your account is your responsibility.
              </p>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                2.3 Account Security
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                You must notify DriveShala immediately at <a href="mailto:support@driveshala.com" className="text-brand-yellow hover:underline font-medium">support@driveshala.com</a> if you suspect unauthorized access to your account. We are not liable for losses arising from unauthorized use of your credentials where you have failed to maintain adequate account security.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                3. Platform Usage and Conduct
              </h2>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                3.1 Permitted Use
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-3">
                DriveShala grants you a limited, non-exclusive, non-transferable, and revocable license to access and use the platform for its intended purpose: discovering driving schools, booking and managing driving lessons, tracking your learning progress, and communicating with education providers through the tools we offer.
              </p>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                3.2 Prohibited Activities
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-3">
                You agree not to engage in any of the following activities while using DriveShala:
              </p>
              <ul className="space-y-3 ml-0">
                {[
                  'Providing false, misleading, or fraudulent information in your account profile or during any interaction on the platform.',
                  'Attempting to access another user\'s account, or impersonating any person or entity.',
                  'Using automated tools, bots, scrapers, or similar technology to extract data from the platform or interfere with its operation.',
                  'Uploading or transmitting content that is unlawful, defamatory, abusive, or infringes upon the intellectual property rights of others.',
                  'Circumventing, disabling, or interfering with any security features or access restrictions of the platform.',
                  'Using the platform for any commercial purpose not expressly authorized by DriveShala, including reselling access or services.',
                  'Engaging in any activity that disrupts, degrades, or impairs the functionality or performance of the platform for other users.',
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
                4. Bookings, Scheduling, and Cancellations
              </h2>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                4.1 Booking Process
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-3">
                When you book a driving lesson through DriveShala, you are entering into a direct arrangement with the driving school or instructor offering that lesson. DriveShala facilitates this process by providing scheduling tools, confirmation notifications, and communication channels, but is not a party to the service agreement between you and the education provider.
              </p>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                4.2 Cancellation and Rescheduling
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-3">
                Cancellation and rescheduling policies may vary by driving school. You are responsible for reviewing and understanding the specific policies of each school before confirming a booking. DriveShala will display applicable cancellation terms where available, but the driving school retains authority over enforcement of their own policies.
              </p>

              <h3 className="text-[17px] sm:text-[18px] font-semibold text-brand-dark mb-3 mt-6">
                4.3 Payment Terms
              </h3>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                When payment features are introduced on the platform, all financial transactions will be processed through secure, third-party payment gateways that comply with applicable financial regulations. Pricing, payment schedules, and refund eligibility will be clearly displayed at the time of booking. DriveShala is not responsible for pricing disputes between you and a driving school.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                5. Intellectual Property
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                All content, design elements, trademarks, logos, icons, graphics, text, software, and other materials displayed on or through the DriveShala platform are the exclusive property of DriveShala or its content suppliers and are protected by applicable intellectual property laws.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                You may not reproduce, distribute, modify, create derivative works from, publicly display, or commercially exploit any of these materials without prior written authorization from DriveShala. The DriveShala name, logo, and all related product names, designs, and slogans are trademarks of DriveShala. You are not granted any right or license to use these marks without our express written consent.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                6. User-Generated Content
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                If you submit reviews, feedback, ratings, or other content through the platform, you grant DriveShala a non-exclusive, worldwide, royalty-free, perpetual license to use, display, reproduce, and distribute that content in connection with operating and promoting the platform.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                You represent that any content you submit is accurate, does not violate the rights of any third party, and complies with applicable laws. DriveShala reserves the right to remove or modify user-generated content that violates these terms or is otherwise objectionable, at our sole discretion and without prior notice.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                7. Limitation of Liability
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                DriveShala provides the platform on an "as is" and "as available" basis. While we strive to ensure accuracy and reliability, we do not warrant that the platform will be uninterrupted, error-free, or that any defects will be corrected within a specific timeframe.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                To the maximum extent permitted by applicable law, DriveShala, its directors, employees, partners, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the platform, including but not limited to loss of data, revenue, opportunities, or goodwill.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                DriveShala is not responsible for the quality, safety, legality, or any aspect of the driving instruction services provided by driving schools and instructors accessible through the platform. Your decision to engage with any education provider is made at your own risk and discretion.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                8. Indemnification
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                You agree to indemnify, defend, and hold harmless DriveShala and its officers, directors, employees, agents, and affiliates from and against any claims, liabilities, damages, losses, and expenses (including reasonable legal fees) arising out of or related to your violation of these terms, your use of the platform, your interaction with driving schools or instructors, or any content you submit through the platform.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                9. Termination
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                You may deactivate your account at any time by contacting our support team or using the account management features within the application. Upon deactivation, your access to the platform will be revoked, and your personal data will be handled in accordance with our Privacy Policy.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                DriveShala reserves the right to suspend or terminate your account without prior notice if we determine, at our sole discretion, that you have violated these terms, engaged in fraudulent or harmful activity, or posed a risk to other users or the integrity of the platform. Provisions of these terms that by their nature should survive termination shall remain in effect.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                10. Dispute Resolution and Governing Law
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                These Terms of Service are governed by and construed in accordance with the laws of India, without regard to conflict of law principles. Any dispute arising out of or in connection with these terms shall first be attempted to be resolved through good-faith negotiation between the parties.
              </p>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                If a resolution cannot be reached through negotiation within thirty days, the dispute shall be submitted to the exclusive jurisdiction of the courts located in India. You agree to waive any objection to the exercise of jurisdiction over you by such courts and to the venue of proceedings in such courts.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                11. Modifications to These Terms
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                DriveShala reserves the right to modify these Terms of Service at any time. When significant changes are made, we will provide notice through the application, via email, or by posting a revised version on our website. Your continued use of the platform after such modifications constitutes your acceptance of the updated terms. We encourage you to review these terms periodically to stay informed of any changes.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                12. Severability
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                If any provision of these terms is found to be invalid, unlawful, or unenforceable by a court of competent jurisdiction, that provision shall be modified to the minimum extent necessary to make it enforceable, or if modification is not possible, it shall be severed from these terms. The remaining provisions shall continue in full force and effect.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                13. Entire Agreement
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8]">
                These Terms of Service, together with our Privacy Policy, constitute the entire agreement between you and DriveShala regarding your use of the platform and supersede all prior or contemporaneous communications, proposals, and agreements, whether oral or written, between you and DriveShala.
              </p>
            </section>

            <section>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-brand-dark tracking-tight mb-4">
                14. Contact Information
              </h2>
              <p className="text-[15px] text-brand-body leading-[1.8] mb-4">
                For questions or concerns regarding these Terms of Service, please reach out to us:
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
