interface SectionWrapperProps {
  children: React.ReactNode
  id?: string
  className?: string
  background?: 'white' | 'light' | 'blue' | 'dark'
}

export default function SectionWrapper({
  children,
  id,
  className = '',
  background = 'white',
}: SectionWrapperProps) {
  const backgrounds = {
    white: 'bg-white',
    light: 'bg-brand-surface',
    blue: 'bg-brand-blue-light',
    dark: 'bg-brand-dark text-white',
  }

  return (
    <section
      id={id}
      className={`py-14 sm:py-20 md:py-24 lg:py-32 ${backgrounds[background]} ${className}`}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {children}
      </div>
    </section>
  )
}
