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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-header ${
          scrolled
            ? 'border-b border-white/[0.06]'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-[56px] lg:h-[64px]">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group flex-shrink-0"
              aria-label="DriveShala Home"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
            >
              <div className="w-8 h-8 rounded-lg bg-[#0A0D14] border border-white/10 flex items-center justify-center p-1.5">
                <img
                  src="/logo/symbol-yellow-transparent.svg"
                  alt="DriveShala"
                  className="h-5 w-5 object-contain"
                />
              </div>
              <span className="text-[18px] lg:text-[19px] font-bold tracking-[-0.02em] text-white">
                Drive<span className="text-[#FFD000]">Shala</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {navLinks.map((link) => (
                link.href.startsWith('http') ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 text-[13px] font-medium text-white/60 hover:text-white transition-colors rounded-md"
                  >
                    {link.label}
                  </a>
                ) : link.href.startsWith('/') && !link.href.startsWith('/#') ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`px-3 py-2 text-[13px] font-medium transition-colors rounded-md ${
                      location.pathname === link.href
                        ? 'text-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="px-3 py-2 text-[13px] font-medium text-white/60 hover:text-white transition-colors rounded-md"
                  >
                    {link.label}
                  </a>
                )
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center flex-shrink-0">
              <a
                href="https://school.driveshala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-4 text-[13px] font-semibold text-[#0A0D14] bg-[#FFD000] rounded-lg hover:bg-[#E5BC00] transition-colors inline-flex items-center gap-1.5"
              >
                Register School
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center -mr-1 cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <div className="w-5 h-3.5 flex flex-col justify-between">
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
