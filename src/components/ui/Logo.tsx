import { business } from '../../config/business'
import { cn } from '../../lib/cn'

/** Two linked rings: one record, held in common by the maker and the seller. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn('shrink-0', className)} aria-hidden="true">
      <circle cx="24" cy="32" r="15" fill="none" stroke="var(--color-accent)" strokeWidth="7" />
      <circle cx="40" cy="32" r="15" fill="none" stroke="var(--color-accent2)" strokeWidth="7" />
      <path d="M32 19.6a15 15 0 0 1 0 24.8" fill="none" stroke="var(--color-accent)" strokeWidth="7" />
    </svg>
  )
}

export function Logo({ className, compact, light }: { className?: string; compact?: boolean; light?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <LogoMark className="h-7 w-7 transition-transform duration-700 group-hover:rotate-180" />
      {!compact && <span className={cn('text-[1.15rem] font-semibold tracking-[-0.03em]', light ? 'text-on-accent' : 'text-ink')}>{business.name}</span>}
    </span>
  )
}
