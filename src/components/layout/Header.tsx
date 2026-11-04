import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import MobileMenu from './MobileMenu'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Courses', href: '/#services' },
  { label: 'How It Works', href: '/#what-we-offer' },
  { label: 'Contact', href: '/contact' },
  { label: 'Become a Partner', href: '/become-a-partner' },
  { label: 'Register School', href: 'https://school.driveshala.com' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#') && location.pathname === '/') {
      e.preventDefault()
      const id = href.replace('/#', '')
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else if (href.startsWith('/#') && location.pathname !== '/') {
      // Navigate to home first, then scroll
      e.preventDefault()
      navigate('/')
      setTimeout(() => {
        const id = href.replace('/#', '')
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 glass-header ${
          scrolled
            ? 'shadow-[0_1px_3px_rgba(0,0,0,0.4)] border-b border-brand-border/10'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-[64px] lg:h-[76px]">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 group flex-shrink-0"
              aria-label="DriveShala Home"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
            >
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-[#0A0D14] border border-[#FFD000]/40 flex items-center justify-center p-1.5 shadow-[0_2px_12px_rgba(255,208,0,0.2)] transition-all duration-300 group-hover:border-[#FFD000] group-hover:scale-105">
                <img
                  src="/logo/symbol-yellow-transparent.svg"
                  alt="DriveShala"
                  className="h-6 w-6 lg:h-7 lg:w-7 object-contain"
                />
              </div>
              <span className="text-[20px] lg:text-[22px] font-black tracking-[-0.03em] text-white font-display">
                Drive<span className="text-[#FFD000]">Shala</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                link.href.startsWith('http') ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative px-3.5 py-2 text-[14px] font-medium text-white/90 hover:text-[#FFD000] transition-colors duration-200 rounded-lg group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#FFD000] rounded-full transition-all duration-200 group-hover:w-5" />
                  </a>
                ) : link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`relative px-3.5 py-2 text-[14px] font-medium transition-colors duration-200 rounded-lg group ${
                      location.pathname === link.href
                        ? 'text-[#FFD000] font-semibold'
                        : 'text-white/90 hover:text-[#FFD000]'
                    }`}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#FFD000] rounded-full transition-all duration-200 ${
                      location.pathname === link.href ? 'w-5' : 'w-0 group-hover:w-5'
                    }`} />
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="relative px-3.5 py-2 text-[14px] font-medium text-white/90 hover:text-[#FFD000] transition-colors duration-200 rounded-lg group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-[#FFD000] rounded-full transition-all duration-200 group-hover:w-5" />
                  </a>
                )
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-2.5 px-5 text-[13px] rounded-xl font-bold tracking-tight shadow-sm inline-flex items-center gap-1.5"
              >
                Register School
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="ml-0.5">
                  <path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center -mr-1 cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block w-full h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${
                    mobileOpen ? 'rotate-45 translate-y-[5px]' : ''
                  }`}
                />
                <span
                  className={`block w-full h-[1.5px] bg-white rounded-full transition-all duration-300 ${
                    mobileOpen ? 'opacity-0 scale-x-0' : ''
                  }`}
                />
                <span
                  className={`block w-full h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${
                    mobileOpen ? '-rotate-45 -translate-y-[5px]' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
      />
    </>
  )
}
