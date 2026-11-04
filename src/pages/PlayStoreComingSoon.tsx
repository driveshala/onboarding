import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

export default function PlayStoreComingSoon() {
  return (
    <PageContainer>
      <SEOHead
        title="DriveShala for Android — Google Play Store"
        description="DriveShala for Android is launching soon on Google Play Store. Learn driving, book sessions with verified driving schools, and track your licensing journey."
        canonical="https://driveshala.com/download/android"
      />

      <Header />

      <main className="flex-1 relative min-h-screen overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(255,208,0,0.08),transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12 w-full pt-36 lg:pt-44 pb-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left content */}
            <div className="max-w-lg">
              <span className="inline-flex items-center px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0D14] bg-[#FFD000]/30 rounded-md">
                Android Release
              </span>

              <h1 className="mt-6 text-[38px] sm:text-[48px] lg:text-[56px] font-black leading-[1.06] tracking-[-0.035em] text-[#0A0D14]">
                Coming Soon to{' '}
                <span className="text-gradient">Google Play</span>
              </h1>

              <p className="mt-5 text-[16px] sm:text-[18px] text-slate-600 leading-[1.7]">
                We are putting the final touches on the DriveShala Android application. Discover top-rated driving schools, manage practical lesson times, and prepare for your RTO driving test right from your phone.
              </p>

              {/* Store badge preview */}
              <div className="mt-8 flex items-center gap-3.5 pl-4 pr-6 py-3.5 bg-[#0A0D14] rounded-xl text-white w-fit shadow-md">
                <svg width="22" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M4.068 3.198A1.24 1.24 0 003.5 4.18v15.64c0 .4.21.76.568.98l8.432-8.8-8.432-8.802z" fill="#4285F4"/>
                  <path d="M16.13 8.358L4.068 3.198l8.432 8.802 3.63-3.642z" fill="#34A853"/>
                  <path d="M4.068 20.8l12.062-5.158-3.63-3.642-8.432 8.8z" fill="#EA4335"/>
                  <path d="M20.152 10.898l-4.022-2.54-3.63 3.642 3.63 3.642 4.022-2.54c.553-.35.553-1.854 0-2.204z" fill="#FBBC04"/>
                </svg>
                <div className="text-left">
                  <div className="text-[9px] font-semibold text-white/50 uppercase tracking-[0.08em] leading-none">Launching soon on</div>
                  <div className="text-[16px] font-bold leading-tight mt-0.5">Google Play</div>
                </div>
              </div>

              {/* Driving school owner callout */}
              <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[13px] font-bold text-slate-800">
                  Are you a Driving School Owner?
                </p>
                <p className="text-[12px] text-slate-600 mt-1">
                  The DriveShala School Portal is live now with a 30-Day Free Trial on automated WhatsApp document renewals.
                </p>
                <a
                  href="https://school.driveshala.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-[13px] font-bold text-[#0A0D14] underline hover:text-black"
                >
                  Register your school online &rarr;
                </a>
              </div>

              <div className="mt-8">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-slate-600 hover:text-[#0A0D14] transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M13 8H3M7 4L3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Back to Homepage
                </Link>
              </div>
            </div>

            {/* Right — Image + feature card */}
            <div className="space-y-5">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="/images/im1.png"
                  alt="Learner using DriveShala app on smartphone"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-4">
                  What to Expect
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Instant School Matching',
                    'Curriculum Checklist',
                    'Form 5 Eligibility Check',
                    'Direct RTO Guidance',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-[#FFD000] flex-shrink-0" />
                      <span className="text-[13px] font-bold text-slate-800">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0A0D14] p-1.5 flex items-center justify-center">
                    <img src="/logo/symbol-yellow-transparent.svg" alt="DriveShala" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <p className="text-[13px] font-black text-[#0A0D14]">Drive<span className="text-[#FFD000]">Shala</span></p>
                    <p className="text-[11px] text-slate-500">Android Edition &bull; Release Pending</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </PageContainer>
  )
}
