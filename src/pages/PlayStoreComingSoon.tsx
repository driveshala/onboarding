import { Link } from 'react-router-dom'
import SEOHead from '../components/ui/SEOHead'
import PageContainer from '../components/layout/PageContainer'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'


export default function PlayStoreComingSoon() {
  return (
    <PageContainer>
      <SEOHead
        title="DriveShala for Android — Coming Soon | Google Play"
        description="DriveShala for Android is coming soon to Google Play Store. Get ready to discover, book, and manage driving lessons with a premium mobile experience on your Android device."
        canonical="https://driveshala.com/download/android"
      />

      <Header />

      <main className="flex-1 relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(21,101,216,0.05),transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-12 w-full pt-40 lg:pt-48 pb-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left content */}
            <div className="max-w-lg">
              <span className="inline-flex items-center px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow bg-brand-yellow/[0.06] rounded-full border border-brand-yellow/[0.08] animate-fade-in-up">
                Android
              </span>

              <h1 className="mt-8 text-[38px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.035em] text-brand-dark animate-fade-in-up delay-100">
                Coming Soon to{' '}
                <span className="text-gradient">Google Play</span>
              </h1>

              <p className="mt-5 text-[17px] lg:text-[18px] text-brand-body leading-[1.75] animate-fade-in-up delay-200">
                We are putting the finishing touches on DriveShala for Android.
                A premium driving lesson experience built with meticulous care
                is almost ready for your device.
              </p>

              {/* Store badge preview */}
              <div className="mt-8 flex items-center gap-3.5 pl-4 pr-6 py-3.5 bg-brand-dark rounded-[14px] text-white w-fit opacity-50 cursor-default animate-fade-in-up delay-300">
                <svg width="22" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M4.068 3.198A1.24 1.24 0 003.5 4.18v15.64c0 .4.21.76.568.98l8.432-8.8-8.432-8.802z" fill="#4285F4"/>
                  <path d="M16.13 8.358L4.068 3.198l8.432 8.802 3.63-3.642z" fill="#34A853"/>
                  <path d="M4.068 20.8l12.062-5.158-3.63-3.642-8.432 8.8z" fill="#EA4335"/>
                  <path d="M20.152 10.898l-4.022-2.54-3.63 3.642 3.63 3.642 4.022-2.54c.553-.35.553-1.854 0-2.204z" fill="#FBBC04"/>
                </svg>
                <div className="text-left">
                  <div className="text-[9px] font-medium text-white/50 uppercase tracking-[0.08em] leading-none">Coming soon to</div>
                  <div className="text-[16px] font-semibold leading-tight mt-0.5">Google Play</div>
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
              {/* Hero image — learner with app */}
              <div className="rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)]">
                <img
                  src="/images/im1.png"
                  alt="Learner using DriveShala app on her smartphone to manage driving lessons"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* What to expect card */}
              <div className="bg-white rounded-2xl border border-brand-border p-6 sm:p-8 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.06)]">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-muted mb-5">
                  What to Expect
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Effortless Discovery',
                    'Real-Time Booking',
                    'Progress Tracking',
                    'Smart Reminders',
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
                    <p className="text-[11px] text-brand-muted">Launching soon on Google Play Store</p>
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
