import { Link } from 'react-router-dom';

const platformLinks = [
  { label: 'Find Driving Schools', href: '/schools' },
  { label: 'RTO Mock Test', href: '/rto-practice' },
  { label: 'Become a Partner', href: '/become-a-partner' },
  { label: 'Driving Instructors', href: '/become-a-partner/instructor' },
];

const schoolPortalLinks = [
  { label: 'Register Your School', href: 'https://school.driveshala.com/register' },
  { label: 'School Portal Login', href: 'https://school.driveshala.com/login' },
  { label: 'Partner School Benefits', href: '/become-a-partner/school' },
];

const companyLinks = [
  { label: 'About DriveShala', href: '/about' },
  { label: 'Contact & Support', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
];

export default function Footer() {
  return (
    <footer className="safe-bottom border-t border-[#203358] bg-[#102044] pb-24 text-white lg:pb-0" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="mb-4 inline-flex items-center">
              <img
                src="/brand/Horizontal-White.svg"
                alt="DriveShala"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-[#C2CCDD]">
              India&apos;s verified motor driving school directory and booking platform. Compare exact distances, inspect transparent fees, and reserve training slots online.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                to="/download/android"
                className="inline-flex items-center gap-2 rounded-lg border border-[#203358] bg-[#203358]/50 px-3 py-2 text-[12px] font-medium text-[#DEE4EF] transition hover:bg-[#244DED] hover:border-[#244DED] hover:text-white"
              >
                Google Play
              </Link>
              <Link
                to="/download/ios"
                className="inline-flex items-center gap-2 rounded-lg border border-[#203358] bg-[#203358]/50 px-3 py-2 text-[12px] font-medium text-[#DEE4EF] transition hover:bg-[#244DED] hover:border-[#244DED] hover:text-white"
              >
                App Store
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-3.5 text-[11px] font-semibold uppercase tracking-wider text-white/45">
              For Learners
            </h3>
            <ul className="space-y-2.5">
              {platformLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-[13px] text-white/65 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-3.5 text-[11px] font-semibold uppercase tracking-wider text-white/45">
              For Driving Schools
            </h3>
            <ul className="space-y-2.5">
              {schoolPortalLinks.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith('http') ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-white/65 transition hover:text-white"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      className="text-[13px] text-white/65 transition hover:text-white"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-3.5 text-[11px] font-semibold uppercase tracking-wider text-white/45">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-[13px] text-white/65 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#203358] pt-6 text-[12px] text-[#8C9BB5] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} DriveShala. All rights reserved.</p>
          <p>RTO-verified partner school network across coastal &amp; central India.</p>
        </div>
      </div>
    </footer>
  );
}
