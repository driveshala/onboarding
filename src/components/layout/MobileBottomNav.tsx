import { Link, useLocation } from 'react-router-dom';
import { Search, MapPin, ClipboardCheck, Building2 } from 'lucide-react';

export default function MobileBottomNav() {
  const { pathname } = useLocation();

  // SchoolDetailPage renders its own dedicated thumb-zone checkout CTA bar on mobile
  if (pathname.startsWith('/schools/') && pathname.length > '/schools/'.length) {
    return null;
  }

  const items = [
    {
      label: 'Search',
      href: '/',
      icon: Search,
      active: pathname === '/',
    },
    {
      label: 'Schools',
      href: '/schools',
      icon: MapPin,
      active: pathname === '/schools',
    },
    {
      label: 'RTO Test',
      href: '/rto-practice',
      icon: ClipboardCheck,
      active: pathname === '/rto-practice',
    },
    {
      label: 'Partner',
      href: '/become-a-partner',
      icon: Building2,
      active:
        pathname.startsWith('/become-a-partner') || pathname === '/register-school',
    },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DEE4EF] bg-[#FAFBFD]/95 backdrop-blur-md lg:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1 px-2 py-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 transition-all active:scale-95 ${
                item.active
                  ? 'bg-[#EAF0FF] text-[#244DED]'
                  : 'text-[#52617A] hover:bg-[#EEF2F8] hover:text-[#102044]'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={item.active ? 2.2 : 1.75} />
              <span className="font-mono text-[10px] font-medium tracking-wide">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
