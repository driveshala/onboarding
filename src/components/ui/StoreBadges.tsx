export function GooglePlayBadge({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 135 40" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gp_grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C3FF" />
          <stop offset="100%" stopColor="#244DED" />
        </linearGradient>
      </defs>
      <rect width="135" height="40" rx="5" fill="#000" />
      {/* Play triangle */}
      <path d="M14.5 8.5l13 11.5-13 11.5V8.5z" fill="url(#gp_grad)" />
      <path d="M14.5 8.5l8 7.5-8 7.5V8.5z" fill="#00E676" opacity="0.7" />
      {/* Text */}
      <text x="34" y="14" fill="#fff" fontSize="7" fontFamily="Inter, system-ui, sans-serif" fontWeight="400" letterSpacing="0.3">GET IT ON</text>
      <text x="34" y="28" fill="#fff" fontSize="13" fontFamily="Inter, system-ui, sans-serif" fontWeight="600" letterSpacing="0.2">Google Play</text>
    </svg>
  )
}

export function AppStoreBadge({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 135 40" xmlns="http://www.w3.org/2000/svg">
      <rect width="135" height="40" rx="5" fill="#000" />
      {/* Apple shape */}
      <g transform="translate(12, 7)" fill="#fff">
        <path d="M13.3 6.2c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.7-2.8-.7C4.5 1.5 3 2.5 2.1 4 .4 7.1 1.6 11.7 3.3 14.2c.8 1.2 1.7 2.5 3 2.5 1.2 0 1.7-.8 3.1-.8s1.9.8 3.1.8c1.3 0 2.1-1.2 2.9-2.5.9-1.3 1.3-2.6 1.3-2.7 0 0-2.5-1-2.5-3.8-.1-2.4 2-3.5 2.1-3.5-1.1-1.7-2.9-1.9-3.5-2h-.5zm2.3-3.7C16.2 1.8 16.7.7 16.6 0c-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.7-1 2.8 1.1.1 2.1-.5 2.7-1.3v-.4z" />
      </g>
      {/* Text */}
      <text x="34" y="14" fill="#fff" fontSize="7" fontFamily="Inter, system-ui, sans-serif" fontWeight="400" letterSpacing="0.3">Download on the</text>
      <text x="34" y="28" fill="#fff" fontSize="13" fontFamily="Inter, system-ui, sans-serif" fontWeight="600" letterSpacing="0.2">App Store</text>
    </svg>
  )
}
