import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'


export default function AppStoreComingSoon() {
  return (
    <PageContainer>
      <SEOHead
        title="DriveShala for iOS — Coming Soon | App Store"
        description="DriveShala for iPhone and iPad is coming soon to the Apple App Store. Experience premium driving lesson booking, scheduling, and progress tracking on your iOS device."
        canonical="https://driveshala.com/download/ios"
      />

      <Header />

      <main className="flex-1 relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(33,164,83,0.04),transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12 w-full pt-40 lg:pt-48 pb-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left content */}
            <div className="max-w-lg">
              <span className="inline-flex items-center px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow bg-brand-yellow/[0.06] rounded-full border border-brand-yellow/[0.08] animate-fade-in-up">
                iOS
              </span>

              <h1 className="mt-8 text-[38px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.035em] text-brand-dark animate-fade-in-up delay-100">
                Coming Soon to{' '}
                <span className="text-gradient">App Store</span>
              </h1>

              <p className="mt-5 text-[17px] lg:text-[18px] text-brand-body leading-[1.75] animate-fade-in-up delay-200">
                DriveShala for iPhone and iPad is on its way. We are crafting
                a native-quality experience that matches the premium standards
                Apple users expect.
              </p>

              {/* Store badge preview */}
              <div className="mt-8 flex items-center gap-3.5 pl-4 pr-6 py-3.5 bg-brand-dark rounded-[14px] text-white w-fit opacity-50 cursor-default animate-fade-in-up delay-300">
                <svg width="18" height="22" viewBox="0 0 20 24" fill="white">
                  <path d="M16.52 12.68c-.02-2.15 1.07-3.42 3.28-4.53-1.25-1.79-3.1-2.77-5.52-2.95-2.3-.17-4.81 1.36-5.73 1.36-.96 0-3.15-1.28-4.84-1.28C1.2 5.33-.18 7.56.03 11c.13 2.02.83 4.14 2.1 6.36 1.22 2.12 2.49 4.26 4.47 4.31 1.7.04 2.38-1.1 4.47-1.1 2.06 0 2.67 1.1 4.49 1.06 2-.04 3.14-1.95 4.32-4.08.91-1.55 1.27-2.32 2.06-4.07-5.42-2.07-5.43-8.66-.02-10.78"/>
                  <path d="M13.41 3.64C14.44 2.39 15.17.72 14.97 0c-1.46.1-3.18 1.02-4.18 2.26-.9 1.11-1.72 2.83-1.5 4.47 1.6.05 3.24-.88 4.12-2.09z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[9px] font-medium text-white/50 uppercase tracking-[0.08em] leading-none">Coming soon on the</div>
                  <div className="text-[16px] font-semibold leading-tight mt-0.5">App Store</div>
                </div>
              </div>

              <div className="mt-8 animate-fade-in-up delay-400">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-brand-body hover:text-brand-dark transition-colors duration-300 group"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:-translate-x-1">
                    <path d="M13 8H3M7 4L3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Back to Home
                </Link>
              </div>
            </div>

            {/* Right — Image + feature card */}
            <div className="animate-fade-in-up delay-300 space-y-5">
              {/* Hero image — app in hand showing lesson dashboard */}
              <div className="rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)]">
                <img
                  src="/images/im5.png"
                  alt="DriveShala mobile app showing upcoming lessons and booking dashboard on smartphone"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* What to expect card */}
              <div className="bg-white rounded-2xl border border-brand-border p-6 sm:p-8 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.06)]">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted mb-5">
                  Designed for Apple
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Native iOS Experience',
                    'Seamless Booking',
                    'Intelligent Alerts',
                    'Premium Performance',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow flex-shrink-0" />
                      <span className="text-[13px] font-semibold text-brand-dark">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-brand-border flex items-center gap-3">
                  <img src="/logo.png" alt="" className="w-7 h-7 object-contain" />
                  <div>
                    <p className="text-[13px] font-bold text-brand-dark tracking-tight">DriveShala</p>
                    <p className="text-[11px] text-brand-muted">Launching soon on Apple App Store</p>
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
