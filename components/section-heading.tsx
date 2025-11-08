interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
  titleClassName?: string
  subtitleClassName?: string
  showAccent?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className,
  titleClassName,
  subtitleClassName,
  showAccent = true
}: SectionHeadingProps) {
  return (
    <header className={`relative ${className ?? ''}`}>
      {showAccent ? (
        <div
          aria-hidden
          className="mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-teal-500 via-cyan-400 to-sky-500 shadow-[0_10px_24px_-16px_rgba(14,165,233,0.75)] mx-auto lg:mx-0"
        />
      ) : null}
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-teal-500">{eyebrow}</p>
      ) : null}
      <h2
        className={`mt-3 text-[36px] font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-[48px] ${titleClassName ?? ''}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-5 max-w-2xl text-xl leading-relaxed text-slate-600 ${subtitleClassName ?? ''}`}>{subtitle}</p>
      ) : null}
    </header>
  )
}

