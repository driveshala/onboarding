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

      <main className="flex-1 relative min-h-screen overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(255,208,0,0.08),transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12 w-full pt-36 lg:pt-44 pb-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left content */}
            <div className="max-w-lg">
              <span className="inline-flex items-center px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0A0D14] bg-[#FFD000]/30 rounded-md">
                iOS Release
              </span>

              <h1 className="mt-6 text-[38px] sm:text-[48px] lg:text-[56px] font-black leading-[1.06] tracking-[-0.035em] text-[#0A0D14]">
                Coming Soon to{' '}
                <span className="text-gradient">App Store</span>
              </h1>

              <p className="mt-5 text-[16px] sm:text-[18px] text-slate-600 leading-[1.7]">
                DriveShala for iPhone is on its way. We are crafting a native, high-performance experience tailored with precision for learners across India.
              </p>

              {/* Store badge preview */}
              <div className="mt-8 flex items-center gap-3.5 pl-4 pr-6 py-3.5 bg-[#0A0D14] rounded-xl text-white w-fit shadow-md">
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
                  Access the desktop cloud portal with a 30-Day Free Trial on automated WhatsApp document renewal reminders.
                </p>
                <a
                  href="https://school.driveshala.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-[13px] font-bold text-[#0A0D14] underline hover:text-black"
                >
                  Register your school &rarr;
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
                  src="/images/im5.png"
                  alt="DriveShala mobile app showing lessons on iPhone"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-4">
                  Designed for iOS
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Haptic Feedback',
                    'Interactive Schedules',
                    'RTO Test Simulator',
                    'Dark & Light Mode',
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
                    <p className="text-[11px] text-slate-500">iOS Edition &bull; Launching Soon</p>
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
