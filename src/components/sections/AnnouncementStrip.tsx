export default function AnnouncementStrip() {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-[#0A0A0A] py-1.5 px-4 text-center">
      <p className="text-[11px] sm:text-[12px] font-semibold text-[#FAFAFA] tracking-[0.015em] flex items-center justify-center gap-2">
        <span>School Onboarding is Live:</span>
        <a href="https://school.driveshala.com" target="_blank" rel="noopener noreferrer" className="underline font-bold hover:opacity-80 transition-opacity">
          Register Your Driving School &amp; Start Document Renewals Trial &rarr;
        </a>
      </p>
    </div>
  )
}
