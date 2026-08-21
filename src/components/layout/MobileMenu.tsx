import { Link, useLocation } from 'react-router-dom'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  navLinks: { label: string; href: string }[]
}

export default function MobileMenu({ isOpen, onClose, navLinks }: MobileMenuProps) {
  const location = useLocation()

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#') && location.pathname === '/') {
      e.preventDefault()
      const id = href.replace('/#', '')
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Full-screen panel */}
      <div
        className={`fixed inset-0 bg-brand-blue-deeper z-50 transition-all duration-400 lg:hidden ${
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{
          transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          transitionDuration: isOpen ? '350ms' : '250ms',
        }}
      >
        <div className="flex flex-col h-full safe-bottom">
          {/* Header */}
          <div className="flex items-center justify-between px-5 h-[64px] border-b border-brand-border-light/10 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-white border border-brand-border flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.05)]">
                <img src="/logo.png" alt="DriveShala" className="h-5 w-5 object-contain" />
              </div>
              <span className="text-[18px] font-extrabold tracking-[-0.02em] text-white font-display">
                Drive<span className="text-brand-yellow">Shala</span>
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 5L15 15M15 5L5 15" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Navigation links — staggered entrance */}
          <nav className="flex-1 py-6 px-5 overflow-y-auto" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {navLinks.map((link, i) => (
                <li key={link.label}>
                  {link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                    <Link
                      to={link.href}
                      onClick={onClose}
                      className={`block px-4 py-4 text-[17px] font-medium rounded-2xl transition-all duration-200 ${
                        isOpen ? 'menu-link-enter' : ''
                      } ${
                        location.pathname === link.href
                          ? 'text-brand-yellow bg-brand-yellow/10 font-semibold'
                          : 'text-white hover:bg-white/10 active:bg-white/10'
                      }`}
                      style={isOpen ? { animationDelay: `${60 + i * 40}ms` } : {}}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`block px-4 py-4 text-[17px] font-medium text-white hover:bg-white/10 active:bg-white/10 rounded-2xl transition-all duration-200 ${
                        isOpen ? 'menu-link-enter' : ''
                      }`}
                      style={isOpen ? { animationDelay: `${60 + i * 40}ms` } : {}}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA — slides up */}
          <div className={`px-5 pb-6 pt-3 border-t border-brand-border-light/10 space-y-3 flex-shrink-0 ${isOpen ? 'menu-cta-enter' : ''}`}
               style={isOpen ? { animationDelay: '320ms' } : {}}>
            <button
              onClick={() => {
                onClose()
                setTimeout(() => {
                  const el = document.getElementById('home')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }, 100)
              }}
              className="btn-primary w-full text-[15px] py-4 rounded-2xl"
            >
              Find Driving Schools
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <Link
              to="/contact"
              onClick={onClose}
              className="block w-full text-center px-6 py-3 text-[14px] font-medium text-[rgba(255,255,255,0.7)] hover:text-white transition-colors active:text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
