import { Link } from 'react-router-dom'

const companyLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Become a Partner', href: '/become-a-partner' },
  { label: 'Register School', href: 'https://school.driveshala.com' },
]

const resourceLinks = [
  { label: 'How It Works', href: '/#what-we-offer' },
  { label: 'Courses & Pricing', href: '/#services' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Driving Instructors', href: '/become-a-partner/instructor' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
]

export default function Footer() {
  return (
    <footer className="footer-light safe-bottom bg-[#0A0D14] text-white" role="contentinfo">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">

        <div className="py-10 sm:py-14 lg:py-18 grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 mb-4 group">
              <div className="w-9 h-9 rounded-xl bg-black border border-[#FFD000]/40 flex items-center justify-center p-1.5 shadow-[0_2px_10px_rgba(255,208,0,0.15)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#FFD000]">
                <img src="/logo/symbol-yellow-transparent.svg" alt="DriveShala" className="h-6 w-6 object-contain" />
              </div>
              <span className="text-[20px] font-black tracking-[-0.03em] text-white font-display">
                Drive<span className="text-[#FFD000]">Shala</span>
              </span>
            </Link>
            <p className="text-[13px] text-white/70 leading-[1.7] max-w-[280px] mb-5">
              India's verified driving school network and digital onboarding platform. Discover certified schools, book dual-control lessons, and streamline RTO licensing.
            </p>
            <div className="flex items-center gap-2">
              <Link to="/download/android" className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#121826] border border-[#FFD000]/30 rounded-xl text-white text-[12px] font-medium hover:border-[#FFD000] hover:bg-[#1A2338] transition-all active:scale-[0.96]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFD000"><path d="M3.18 1.33L13.23 12 3.18 22.67c-.38-.53-.18-1.15-.18-1.67V3c0-.52-.2-1.14.18-1.67zm1.34-.6L16.73 7.6l-3.03 3.03L4.52.73zM20.16 10.81L17.5 9.3 14.26 12l3.24 2.7 2.66-1.51c.78-.44.78-1.93 0-2.38zM4.52 23.27l9.18-9.9-3.03-3.03L4.52 23.27z"/></svg>
                Google Play
              </Link>
              <Link to="/download/ios" className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#121826] border border-[#FFD000]/30 rounded-xl text-white text-[12px] font-medium hover:border-[#FFD000] hover:bg-[#1A2338] transition-all active:scale-[0.96]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFD000"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                App Store
              </Link>
            </div>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold text-white mb-3 sm:mb-4 tracking-wider uppercase text-[#FFD000]">Platform</h3>
            <ul className="space-y-2 sm:space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('http') ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[13px] text-white/70 hover:text-[#FFD000] transition-colors duration-200">
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.href} className="text-[13px] text-white/70 hover:text-[#FFD000] transition-colors duration-200">{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-bold text-white mb-3 sm:mb-4 tracking-wider uppercase text-[#FFD000]">Resources</h3>
            <ul className="space-y-2 sm:space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-[13px] text-white/70 hover:text-[#FFD000] transition-colors duration-200">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + Social */}
          <div className="col-span-2 lg:col-span-4 flex flex-col lg:items-end">
            <div className="mb-5">
              <h3 className="text-[12px] font-bold text-white mb-3 sm:mb-4 tracking-wider uppercase lg:text-right text-[#FFD000]">Trust &amp; Legal</h3>
              <ul className="space-y-2 sm:space-y-2.5">
                {legalLinks.map((link) => (
                  <li key={link.label} className="lg:text-right">
                    <Link to={link.href} className="text-[13px] text-white/70 hover:text-[#FFD000] transition-colors duration-200">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-2">
              <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="social-icon border-white/15 text-white/70 hover:text-[#FFD000] hover:border-[#FFD000]" aria-label="WhatsApp">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="social-icon border-white/15 text-white/70 hover:text-[#FFD000] hover:border-[#FFD000]" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer" className="social-icon border-white/15 text-white/70 hover:text-[#FFD000] hover:border-[#FFD000]" aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://x.com/" target="_blank" rel="noopener noreferrer" className="social-icon border-white/15 text-white/70 hover:text-[#FFD000] hover:border-[#FFD000]" aria-label="X">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-[12px]">
          <p>
            &copy; {new Date().getFullYear()} DriveShala Technologies Private Limited. All rights reserved.
          </p>
          <p>
            Official Motor Training School Onboarding &amp; Compliance Platform.
          </p>
        </div>
      </div>
    </footer>
  )
}
