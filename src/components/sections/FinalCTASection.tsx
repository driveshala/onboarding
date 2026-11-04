import { Link } from 'react-router-dom'

export default function FinalCTASection() {
  return (
    <section className="bg-[#0A0D14] text-white">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10 py-20 sm:py-28 lg:py-32">
        <div className="max-w-[560px] mx-auto text-center">
          <h2 className="text-[28px] sm:text-[38px] lg:text-[44px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
            Ready to get started?
          </h2>
          <p className="mt-4 text-[16px] text-white/50 leading-[1.7] max-w-[440px] mx-auto">
            Whether you want to learn driving or manage your driving school operations, DriveShala is here.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://school.driveshala.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3.5 text-[14px] font-semibold text-[#0A0D14] bg-[#FFD000] rounded-xl hover:bg-[#E5BC00] transition-colors text-center"
            >
              Register driving school
            </a>

            <Link
              to="/download/android"
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 border border-white/12 rounded-xl text-white/70 hover:text-white hover:border-white/25 transition-colors"
            >
              <svg width="16" height="18" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
                <path d="M4.068 3.198A1.24 1.24 0 003.5 4.18v15.64c0 .4.21.76.568.98l8.432-8.8-8.432-8.802z" fill="#4285F4"/>
                <path d="M16.13 8.358L4.068 3.198l8.432 8.802 3.63-3.642z" fill="#34A853"/>
                <path d="M4.068 20.8l12.062-5.158-3.63-3.642-8.432 8.8z" fill="#EA4335"/>
                <path d="M20.152 10.898l-4.022-2.54-3.63 3.642 3.63 3.642 4.022-2.54c.553-.35.553-1.854 0-2.204z" fill="#FBBC04"/>
              </svg>
              <span className="text-[14px] font-medium">Get the student app</span>
            </Link>
          </div>

          <p className="mt-8 text-[12px] text-white/25">
            India's driving education and school compliance platform.
          </p>
        </div>
      </div>
    </section>
  )
}
