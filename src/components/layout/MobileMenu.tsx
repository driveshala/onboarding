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
    <div className="fixed inset-0 z-50 flex flex-col bg-[#FAFBFD] lg:hidden">
      <div className="flex h-16 items-center justify-between border-b border-[#DEE4EF] px-4">
        <Link to="/" onClick={onClose} className="flex items-center">
          <img
            src="/brand/Horizontal-Primary.svg"
            alt="DriveShala"
            className="h-7 w-auto object-contain"
          />
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DEE4EF] bg-white text-[#102044] hover:bg-[#F6F8FC]"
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
                    className="flex items-center justify-between rounded-xl border border-transparent px-4 py-3.5 text-[15px] font-medium text-[#102044] hover:bg-[#EEF2F8]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]" />
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    onClick={onClose}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] ${
                      isActive
                        ? 'border border-[#C7D5FF] bg-[#EAF0FF] font-semibold text-[#244DED]'
                        : 'font-medium text-[#52617A] hover:bg-white hover:text-[#102044]'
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
              className="block rounded-xl px-4 py-3.5 text-[15px] font-medium text-[#52617A] hover:bg-white hover:text-[#102044]"
            >
              About DriveShala
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              onClick={onClose}
              className="block rounded-xl px-4 py-3.5 text-[15px] font-medium text-[#52617A] hover:bg-white hover:text-[#102044]"
            >
              Contact &amp; Support
            </Link>
          </li>
        </ul>
      </nav>

      <div className="safe-bottom space-y-2.5 border-t border-[#DEE4EF] bg-white p-4">
        <Link
          to="/schools"
          onClick={onClose}
          className="flex h-11 w-full items-center justify-center rounded-xl bg-[#244DED] text-[14px] font-semibold text-white hover:bg-[#193AC4]"
        >
          Search Schools Near Me
        </Link>
        <a
          href="https://school.driveshala.com/register"
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="flex h-11 w-full items-center justify-center rounded-xl border border-[#DEE4EF] bg-[#F6F8FC] text-[14px] font-semibold text-[#102044]"
        >
          Register Driving School
        </a>
      </div>
    </div>
  );
}
