import { Link } from 'react-router-dom'

export default function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#0A0D14] text-white">
      {/* Background image — student with instructor */}
      <div className="absolute inset-0">
        <img
          src="/images/im3.png"
          alt=""
          className="w-full h-full object-cover object-top opacity-20"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/90 to-[#0A0D14]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(255,208,0,0.12),transparent_60%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 md:py-32">
        <div className="max-w-[620px] mx-auto text-center">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFD000] mb-4">
            Join the DriveShala Ecosystem
          </span>
          <h2 className="text-[32px] sm:text-[44px] lg:text-[52px] font-black leading-[1.08] tracking-[-0.035em] text-white">
            Your Journey <span className="text-[#FFD000]">Starts Here</span>
          </h2>
          <p className="mt-4 text-[15px] sm:text-[17px] text-white/70 leading-[1.7] max-w-[480px] mx-auto">
            Whether you want to learn confident driving or scale your driving school operations with automated document renewal alerts, DriveShala is ready.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://school.driveshala.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 text-[15px] font-bold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#FFE600] transition-all duration-300 active:scale-[0.98] shadow-[0_4px_24px_rgba(255,208,0,0.3)] text-center"
            >
              Register Driving School (30-Day Trial) →
            </a>

            <Link
              to="/download/android"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3.5 border border-white/20 rounded-xl text-white hover:border-white/50 hover:bg-white/[0.06] transition-all duration-300"
            >
              <svg width="18" height="20" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                <path d="M4.068 3.198A1.24 1.24 0 003.5 4.18v15.64c0 .4.21.76.568.98l8.432-8.8-8.432-8.802z" fill="#4285F4"/>
                <path d="M16.13 8.358L4.068 3.198l8.432 8.802 3.63-3.642z" fill="#34A853"/>
                <path d="M4.068 20.8l12.062-5.158-3.63-3.642-8.432 8.8z" fill="#EA4335"/>
                <path d="M20.152 10.898l-4.022-2.54-3.63 3.642 3.63 3.642 4.022-2.54c.553-.35.553-1.854 0-2.204z" fill="#FBBC04"/>
              </svg>
              <span className="text-[14px] font-semibold text-white">Get Student App</span>
            </Link>
          </div>

          <p className="mt-6 text-[12px] text-white/40">
            India's Trusted Platform for Driving Education & School Compliance
          </p>
        </div>
      </div>
    </section>
  )
}
