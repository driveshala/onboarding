import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

export default function AppStoreComingSoon() {
  return (
    <PageContainer>
      <SEOHead
        title="DriveShala for iOS — Apple App Store"
        description="DriveShala for iPhone is launching soon on the Apple App Store. Experience premium driving lesson booking, scheduling, and RTO test readiness."
        canonical="https://driveshala.com/download/ios"
      />

      <Header />

      <main className="flex-1 relative min-h-screen overflow-hidden bg-[#FAFAFA]">
        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12 w-full pt-12 lg:pt-20 pb-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left content */}
            <div className="max-w-lg">
              <span className="inline-flex items-center px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FAFAFA] bg-[#0A0A0A] rounded-md">
                iOS Release
              </span>

              <h1 className="mt-6 text-[34px] sm:text-[48px] lg:text-[54px] font-black leading-[1.06] tracking-[-0.035em] text-[#0A0A0A]">
                Coming Soon to App Store
              </h1>

              <p className="mt-5 text-[16px] sm:text-[18px] text-slate-600 leading-[1.7]">
                DriveShala for iPhone is on its way. We are crafting a native, high-performance experience tailored with precision for learners across India.
              </p>

              {/* Store badge preview */}
              <div className="mt-8 flex items-center gap-3.5 pl-4 pr-6 py-3.5 bg-[#0A0A0A] rounded-xl text-white w-fit shadow-md">
                <svg width="18" height="22" viewBox="0 0 20 24" fill="white">
                  <path d="M16.52 12.68c-.02-2.15 1.07-3.42 3.28-4.53-1.25-1.79-3.1-2.77-5.52-2.95-2.3-.17-4.81 1.36-5.73 1.36-.96 0-3.15-1.28-4.84-1.28C1.2 5.33-.18 7.56.03 11c.13 2.02.83 4.14 2.1 6.36 1.22 2.12 2.49 4.26 4.47 4.31 1.7.04 2.38-1.1 4.47-1.1 2.06 0 2.67 1.1 4.49 1.06 2-.04 3.14-1.95 4.32-4.08.91-1.55 1.27-2.32 2.06-4.07-5.42-2.07-5.43-8.66-.02-10.78"/>
                  <path d="M13.41 3.64C14.44 2.39 15.17.72 14.97 0c-1.46.1-3.18 1.02-4.18 2.26-.9 1.11-1.72 2.83-1.5 4.47 1.6.05 3.24-.88 4.12-2.09z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[9px] font-semibold text-white/50 uppercase tracking-[0.08em] leading-none">Launching soon on</div>
                  <div className="text-[16px] font-bold leading-tight mt-0.5">App Store</div>
                </div>
              </div>

              {/* School callout */}
              <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[13px] font-bold text-slate-800">
                  Driving School Management Portal
                </p>
                <p className="text-[12px] text-slate-600 mt-1">
                  Access the desktop cloud portal with an included trial on automated WhatsApp document renewal reminders.
                </p>
                <a
                  href="https://school.driveshala.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-[13px] font-bold text-[#0A0A0A] underline hover:text-black"
                >
                  Register your school &rarr;
                </a>
              </div>

              <div className="mt-8">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-slate-600 hover:text-[#0A0A0A] transition-colors"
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
              <div className="rounded-2xl overflow-hidden shadow-sm border border-[#0A0A0A]/12">
                <img
                  src="/photos/steering-open-road.jpg"
                  alt="DriveShala verified driving lessons preview"
                  className="w-full h-auto object-cover grayscale contrast-105"
                />
              </div>

              <div className="bg-white rounded-2xl border border-[#0A0A0A]/12 p-6 sm:p-8 shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]/50 mb-4">
                  Designed for iOS
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Haptic Feedback',
                    'Interactive Schedules',
                    'RTO Test Simulator',
                    'Clean Monochrome UI',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[#0A0A0A] flex-shrink-0" aria-hidden="true">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="text-[13px] font-bold text-[#0A0A0A]">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-[#0A0A0A]/10 flex items-center justify-between gap-3">
                  <img src="/brand/horizontal_obsidian-transparent.svg" alt="DriveShala" className="h-6 w-auto object-contain" />
                  <p className="font-mono text-[11px] text-[#0A0A0A]/60">iOS Edition · Launching Soon</p>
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
