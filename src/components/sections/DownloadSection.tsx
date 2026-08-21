import { Link } from 'react-router-dom'

export default function DownloadSection() {
  return (
    <section id="download" className="relative overflow-hidden">
      {/* Background image — DriveShala car on road */}
      <div className="absolute inset-0">
        <img
          src="/images/im7.png"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001233]/95 via-[#001233]/90 to-[#001233]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(245,166,35,0.15),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 md:py-32 lg:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-yellow mb-4 sm:mb-5">Download</span>
            <h2 className="text-[28px] sm:text-[38px] lg:text-[50px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
              Start Your{' '}
              <span className="text-gradient">Journey</span>
            </h2>
            <p className="mt-4 sm:mt-5 text-[14px] sm:text-[16px] lg:text-[18px] text-white/50 leading-[1.7] max-w-[420px]">
              Download DriveShala — a smarter way to learn driving.
              Available soon on both platforms.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to="/download/android"
                className="flex items-center justify-center sm:justify-start gap-3 px-5 py-3.5 bg-brand-yellow rounded-[14px] text-[#002366] hover:shadow-[0_12px_40px_rgba(245,166,35,0.2)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
              >
                <svg width="20" height="22" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                  <path d="M4.068 3.198A1.24 1.24 0 003.5 4.18v15.64c0 .4.21.76.568.98l8.432-8.8-8.432-8.802z" fill="#4285F4"/>
                  <path d="M16.13 8.358L4.068 3.198l8.432 8.802 3.63-3.642z" fill="#34A853"/>
                  <path d="M4.068 20.8l12.062-5.158-3.63-3.642-8.432 8.8z" fill="#EA4335"/>
                  <path d="M20.152 10.898l-4.022-2.54-3.63 3.642 3.63 3.642 4.022-2.54c.553-.35.553-1.854 0-2.204z" fill="#FBBC04"/>
                </svg>
                <div className="text-left">
                  <div className="text-[9px] font-medium text-[#002366]/60 uppercase tracking-[0.08em] leading-none">Get it on</div>
                  <div className="text-[15px] font-bold leading-tight mt-0.5">Google Play</div>
                </div>
              </Link>

              <Link
                to="/download/ios"
                className="flex items-center justify-center sm:justify-start gap-3 px-5 py-3.5 border-2 border-brand-yellow/30 rounded-[14px] text-white hover:border-brand-yellow hover:bg-brand-yellow/5 hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98]"
              >
                <svg width="17" height="20" viewBox="0 0 20 24" fill="white" className="flex-shrink-0">
                  <path d="M16.52 12.68c-.02-2.15 1.07-3.42 3.28-4.53-1.25-1.79-3.1-2.77-5.52-2.95-2.3-.17-4.81 1.36-5.73 1.36-.96 0-3.15-1.28-4.84-1.28C1.2 5.33-.18 7.56.03 11c.13 2.02.83 4.14 2.1 6.36 1.22 2.12 2.49 4.26 4.47 4.31 1.7.04 2.38-1.1 4.47-1.1 2.06 0 2.67 1.1 4.49 1.06 2-.04 3.14-1.95 4.32-4.08.91-1.55 1.27-2.32 2.06-4.07-5.42-2.07-5.43-8.66-.02-10.78"/>
                  <path d="M13.41 3.64C14.44 2.39 15.17.72 14.97 0c-1.46.1-3.18 1.02-4.18 2.26-.9 1.11-1.72 2.83-1.5 4.47 1.6.05 3.24-.88 4.12-2.09z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[9px] font-medium text-white/40 uppercase tracking-[0.08em] leading-none">Download on the</div>
                  <div className="text-[15px] font-bold leading-tight mt-0.5">App Store</div>
                </div>
              </Link>
            </div>

            <p className="mt-6 text-[11px] text-white/20 tracking-wide">
              Free to download &middot; No credit card required
            </p>
          </div>

          {/* Image — instructor with car */}
          <div className="hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
              <img
                src="/images/im2.png"
                alt="Professional DriveShala instructor ready to help you learn driving"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
