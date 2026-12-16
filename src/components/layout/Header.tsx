import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import MobileMenu from './MobileMenu';

const navLinks = [
  { label: 'Find Schools', href: '/schools' },
  { label: 'RTO Mock Test', href: '/rto-practice' },
  { label: 'Become a Partner', href: '/become-a-partner' },
  { label: 'School Login', href: 'https://school.driveshala.com/login' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 h-16 border-b border-[#0A0A0A]/10 bg-[#FAFAFA]/95 backdrop-blur-md transition-shadow ${
          scrolled ? 'shadow-xs' : ''
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center"
            aria-label="DriveShala Home"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <img
              src="/brand/horizontal_obsidian-transparent.svg"
              alt="DriveShala"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isExternal = link.href.startsWith('http');
              const isActive =
                !isExternal &&
                (location.pathname === link.href ||
                  (link.href === '/schools' && location.pathname.startsWith('/schools')));

              if (isExternal) {
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13.5px] font-medium text-[#0A0A0A]/60 transition-colors hover:text-[#0A0A0A]"
                  >
                    {link.label}
                  </a>
                );
              }

              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`border-b-2 py-1 text-[13.5px] transition-colors ${
                    isActive
                      ? 'border-[#0A0A0A] font-semibold text-[#0A0A0A]'
                      : 'border-transparent font-medium text-[#0A0A0A]/60 hover:text-[#0A0A0A]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="https://school.driveshala.com/register"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center justify-center rounded-lg bg-[#0A0A0A] px-4 text-[13px] font-semibold text-[#FAFAFA] transition-colors hover:bg-[#1C1C1C] sm:inline-flex"
            >
              Register Your School
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0A0A0A]/15 bg-[#FAFAFA] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A]/[0.05] lg:hidden"
            >
              <Menu className="h-5 w-5" />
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
  );
}
