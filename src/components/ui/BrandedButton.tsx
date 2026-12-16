import { Link } from 'react-router-dom'

interface BrandedButtonProps {
  children: React.ReactNode
  to?: string
  href?: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
}

export default function BrandedButton({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
}: BrandedButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer select-none'

  const variants = {
    primary:
      'bg-[#0A0A0A] text-[#FAFAFA] hover:bg-[#1C1C1C] active:scale-[0.98]',
    secondary:
      'bg-[#FAFAFA] text-[#0A0A0A] border border-[#0A0A0A]/20 hover:border-[#0A0A0A] active:scale-[0.98]',
    outline:
      'bg-transparent text-[#0A0A0A] border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAFAFA] active:scale-[0.98]',
  }

  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3.5 text-base',
    lg: 'px-9 py-4 text-lg',
  }

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  )
}
