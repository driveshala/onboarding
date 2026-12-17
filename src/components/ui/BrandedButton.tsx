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
      'bg-[#244DED] text-white hover:bg-[#193AC4] active:bg-[#19329E]',
    secondary:
      'bg-[#102044] text-white hover:bg-[#09142D] active:scale-[0.98]',
    outline:
      'bg-white text-[#102044] border border-[#DEE4EF] hover:border-[#244DED] hover:text-[#244DED] active:scale-[0.98]',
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
