export default function AnnouncementStrip() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[#FFD000] py-1.5 px-4 text-center">
      <p className="text-[11px] sm:text-[12px] font-bold text-[#0A0D14] tracking-[0.02em] flex items-center justify-center gap-2">
        <span>⚡ School Onboarding is Live:</span>
        <a href="https://school.driveshala.com" target="_blank" rel="noopener noreferrer" className="underline font-black hover:opacity-80 transition-opacity">
          Register Your Driving School & Get 30-Day Free Trial on Document Renewals &rarr;
        </a>
      </p>
    </div>
  )
}
