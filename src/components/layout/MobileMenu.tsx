import { Link, useLocation } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { label: string; href: string }[];
}

export default function MobileMenu({ isOpen, onClose, navLinks }: MobileMenuProps) {
  const location = useLocation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#FAFAFA] lg:hidden">
      <div className="flex h-16 items-center justify-between border-b border-[#0A0A0A]/10 px-4">
        <Link to="/" onClick={onClose} className="flex items-center">
          <img
            src="/brand/horizontal_obsidian-transparent.svg"
            alt="DriveShala"
            className="h-7 w-auto object-contain"
          />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0A0A0A]/15 bg-white text-[#0A0A0A] hover:bg-[#0A0A0A]/[0.04]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Mobile navigation">
        <ul className="space-y-1.5">
          {navLinks.map((link) => {
            const isExternal = link.href.startsWith('http');
            const isActive = !isExternal && location.pathname === link.href;
            return (
              <li key={link.label}>
                {isExternal ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex items-center justify-between rounded-xl border border-transparent px-4 py-3.5 text-[15px] font-medium text-[#0A0A0A] hover:bg-[#0A0A0A]/[0.04]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#0A0A0A]/50" />
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    onClick={onClose}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] ${
                      isActive
                        ? 'border border-[#0A0A0A]/15 bg-white font-semibold text-[#0A0A0A]'
                        : 'font-medium text-[#0A0A0A]/75 hover:bg-white'
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
          <li>
            <Link
              to="/about"
              onClick={onClose}
              className="block rounded-xl px-4 py-3.5 text-[15px] font-medium text-[#0A0A0A]/75 hover:bg-white"
            >
              About DriveShala
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              onClick={onClose}
              className="block rounded-xl px-4 py-3.5 text-[15px] font-medium text-[#0A0A0A]/75 hover:bg-white"
            >
              Contact &amp; Support
            </Link>
          </li>
        </ul>
      </nav>

      <div className="safe-bottom space-y-2.5 border-t border-[#0A0A0A]/10 bg-white p-4">
        <Link
          to="/schools"
          onClick={onClose}
          className="flex h-11 w-full items-center justify-center rounded-xl bg-[#0A0A0A] text-[14px] font-semibold text-[#FAFAFA]"
        >
          Search Schools Near Me
        </Link>
        <a
          href="https://school.driveshala.com/register"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="flex h-11 w-full items-center justify-center rounded-xl border border-[#0A0A0A]/20 bg-[#FAFAFA] text-[14px] font-semibold text-[#0A0A0A]"
        >
          Register Driving School
        </a>
      </div>
    </div>
  );
}
